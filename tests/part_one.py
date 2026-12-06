"""Check the complete reading path in both languages against a running site."""
import sys
from shutil import which

from playwright.sync_api import expect, sync_playwright


def read_part(browser, base, language):
    page = browser.new_page(viewport={"width": 360, "height": 800}, ignore_https_errors=True)
    english = language == "en"
    try:
        page.goto(f"{base}/{language}/")
        expect(page.locator("#parts .rows a").nth(3)).to_be_attached()
        page.locator("#start").click()
        article = page.locator("#article")
        expect(article.locator("h1")).to_contain_text("Preface" if english else "前言")
        for chapter in range(1, 5):
            article.locator(".chapter-end [rel=next]").click()
            expect(article.locator("h1")).to_contain_text(f"Chapter {chapter}" if english else f"第 {chapter} 章")
            expect(article.locator(".chapter-end [rel=prev]")).to_have_count(1)
            lab = article.locator(".chapter-lab")
            if chapter == 2:
                slider = lab.locator("#sampling-temperature")
                slider.fill("0")
                lab.locator("button").click()
                samples = lab.locator("[aria-live] bdi")
                expect(samples).to_have_count(10)
                assert len(set(samples.all_text_contents())) == 1
                slider.fill("1")
                leading = float(lab.locator("progress").first.get_attribute("value"))
                assert abs(leading - (11.6330 if english else 11.1487)) < 0.0001
            elif chapter == 3:
                lab.locator("textarea").fill("我饿了，想吃面")
                expect(lab.locator("ol li")).to_have_count(7)
                expect(lab.locator("li small").first).to_have_text("ID 35946")
                expect(lab.locator("li small").last).to_have_text("ID 27091")
            elif chapter == 4:
                groups = lab.locator('[role="group"]')
                for i, answer in enumerate((1, 0, 2)):
                    groups.nth(i).locator("button").nth(answer).click()
                    expect(lab.locator("[aria-live]").nth(i)).to_contain_text("Agreed." if english else "判断一致。")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        expect(article.locator(".chapter-end [rel=next]")).to_have_count(1)
        page.locator("#edition-switch").click()
        expect(article.locator("h1")).to_contain_text("第 4 章" if english else "Chapter 4")
        article.locator(".chapter-end [rel=prev]").click()
        expect(article.locator("h1")).to_contain_text("第 3 章" if english else "Chapter 3")
        print(f"{language}: homepage, preface, four chapters, activities and language switch verified")
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=which("chromium"))
        for language in ("en", "zh-cn"):
            read_part(browser, sys.argv[1].rstrip("/"), language)
        browser.close()
