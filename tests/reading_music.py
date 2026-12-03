"""Run with Python, Playwright and Chromium: python tests/reading_music.py"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class QuietFiles(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def check_reader(browser, base, locale, width):
    page = browser.new_page(viewport={"width": width, "height": 800})
    try:
        first = "01-01-learning.md"
        second = "01-02-history.md"
        page.goto(f"{base}/{locale}/?read=docs/01-basics/{first}")
        audio = page.locator("#music-audio")
        toggle = page.locator("#music-toggle")
        expect(toggle).to_be_visible()
        assert audio.evaluate("a => a.paused && !a.currentSrc")
        toggle.click()
        page.wait_for_function("document.querySelector('audio').currentTime > 0.2")
        start = audio.evaluate("""a => {
          window.originalPlayer = a;
          window.interruptions = [];
          for (const type of ['pause', 'emptied', 'loadstart']) {
            a.addEventListener(type, () => interruptions.push(type));
          }
          return a.currentTime;
        }""")

        def expect_chapter(file):
            expect(page.locator("#article h1")).to_be_visible()
            expect(page.locator('#shelf .current')).to_have_attribute("href", f"?read=docs%2F01-basics%2F{file}")
            assert file in page.locator("#edition-switch").get_attribute("href")

        page.locator(f'#article a[href*="{second}"]').last.click()
        expect_chapter(second)
        page.go_back()
        expect_chapter(first)
        page.go_forward()
        expect_chapter(second)
        assert audio.evaluate("a => a === originalPlayer && !a.paused && interruptions.length === 0")
        assert audio.evaluate("a => a.currentTime") > start

        toggle.click()
        paused_at = audio.evaluate("a => a.currentTime")
        shelf = page.locator("#shelf")
        if not shelf.evaluate("s => s.open"):
            shelf.locator(":scope > summary").click()
        page.locator(f'#shelf a[href*="{first}"]').click()
        expect_chapter(first)
        assert audio.evaluate("a => a === originalPlayer && a.paused")
        assert audio.evaluate("a => a.currentTime") == paused_at
        toggle.click()
        page.wait_for_function("t => document.querySelector('audio').currentTime > t", arg=paused_at)
        for track in (2, 3, 1):
            # Exercise the playlist's end-of-track handler without waiting for three full recordings.
            audio.dispatch_event("ended")
            page.wait_for_function("""n => {
                const a = document.querySelector('audio');
                return a.currentSrc.endsWith('gymnopedie-' + n + '.mp3') && !a.paused && a.currentTime > 0;
            }""", arg=track)
    finally:
        page.close()


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1] / "dist"
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietFiles, directory=root)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(executable_path=which("chromium"),
                    args=["--autoplay-policy=user-gesture-required"])
                for locale, width in (("zh-cn", 390), ("en", 1280)):
                    check_reader(browser, f"http://127.0.0.1:{server.server_port}", locale, width)
                    print(f"Continuous playback verified: {locale}, {width}px")
                browser.close()
        finally:
            server.shutdown()
