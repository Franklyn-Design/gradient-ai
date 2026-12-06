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
        page.goto(f"{base}/{locale}/?read=docs/01-basics/01-01-learning.md")
        expect(page).to_have_url(f"{base}/{locale}/")
        expect(page.locator("#start")).to_be_visible()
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

        page.locator('header a[href="?read=appendix/glossary.md"]').click()
        expect(page.locator(".term-sound").first).to_be_visible()
        page.go_back()
        expect(page.locator("#start")).to_be_visible()
        page.go_forward()
        expect(page.locator(".term-sound").first).to_be_visible()
        assert audio.evaluate("a => a === originalPlayer && !a.paused && interruptions.length === 0")
        assert audio.evaluate("a => a.currentTime") > start

        toggle.click()
        paused_at = audio.evaluate("a => a.currentTime")
        page.locator("header .brand").click()
        expect(page.locator("#hero")).to_be_visible()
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


def check_chapter(browser, base, locale):
    page = browser.new_page(viewport={"width": 390, "height": 800})
    try:
        page.goto(f"{base}/{locale}/")
        page.locator("#start").click()
        expect(page.locator("#article h1")).to_contain_text("Preface" if locale == "en" else "前言")
        page.locator(".chapter-end [rel=next]").click()
        expect(page.locator("#article h1")).to_contain_text("Chapter 1" if locale == "en" else "第 1 章")
        panel = page.locator(".chapter-lab")
        choices = panel.locator(".lab-options button")
        expect(choices).to_have_count(3)
        opening = panel.locator("p").first.inner_text()
        choices.first.click()
        first_menu = choices.all_text_contents()
        panel.locator("button").last.click()
        expect(panel.locator("p").first).to_have_text(opening)
        choices.nth(2).click()
        assert choices.all_text_contents() != first_menu
        for step in range(5):
            choices.nth(step % 3).click()
        expect(choices).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    finally:
        page.close()


def check_glossary(browser, base, root):
    page = browser.new_page(viewport={"width": 360, "height": 800})
    audio_requests = []
    page.on("request", lambda req: audio_requests.append(req.url) if "/pronunciation/" in req.url and req.url.endswith(".mp3") else None)
    page.add_init_script("""window.clips = [];
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function(...args) {
          clips.push(this.buffer.duration);
          return start.apply(this, args);
        };""")
    try:
        page.goto(base + "/zh-cn/?read=appendix%2Fglossary.md#term-prompt")
        prompt = page.get_by_role("button", name="听 Prompt 的英文发音")
        expect(prompt).to_be_visible()
        count = len(list((root / "assets/pronunciation").glob("*.mp3")))
        expect(page.locator(".term-sound")).to_have_count(count)
        expect(page.locator(".term-fields")).to_have_count(count)
        assert not audio_requests
        page.locator("#music-toggle").click()
        page.wait_for_function("document.querySelector('audio').currentTime > 0")
        page.evaluate("""() => {
          window.player = document.querySelector('audio');
          window.stops = 0;
          player.addEventListener('pause', () => stops++);
        }""")
        prompt.click()
        page.wait_for_function("clips.length === 1 && clips[0] > 0")
        assert audio_requests[-1].endswith("/prompt.mp3")
        page.locator("#reading-size").fill("26")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#edition-switch").click()
        expect(page.get_by_role("button", name="Hear Prompt", exact=True)).to_be_visible()
        expect(page.locator("#reading-size")).to_have_value("26")
        page.locator("header .brand").click()
        expect(page.locator("#start")).to_be_visible()
        expect(page.locator(".term-sound")).to_have_count(0)
        page.locator('header a[href="?read=appendix/glossary.md"]').click()
        expect(page.locator(".term-sound")).to_have_count(count)
        page.go_back()
        page.go_back()
        expect(page.get_by_role("button", name="Hear Prompt", exact=True)).to_be_visible()
        assert page.evaluate("player === document.querySelector('audio') && !player.paused && stops === 0")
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
                    check_chapter(browser, f"http://127.0.0.1:{server.server_port}", locale)
                    check_reader(browser, f"http://127.0.0.1:{server.server_port}", locale, width)
                    print(f"Continuous playback verified: {locale}, {width}px")
                check_glossary(browser, f"http://127.0.0.1:{server.server_port}", root)
                print("Glossary pronunciation, mobile layout, edition switching and audio continuity verified")
                browser.close()
        finally:
            server.shutdown()
