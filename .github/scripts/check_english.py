"""Check that both language editions ship the same chapters, exercises and definitions."""
import re
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[2]
EN = ROOT / "en"
LINK = re.compile(r"\[[^\]\n]*\]\(([^)\s]+)\)")
ROW = re.compile(r"^\| \[(Chapter (\d+) · [^\]]+)\]\((docs/[^)]+)\) \| .*? \| ([\d,]+) \|$", re.M)


def word_count(path):
    text = re.sub(r"^`{3,}[^\n]*\n.*?^`{3,}[^\S\n]*$", "", path.read_text(), flags=re.M | re.S)
    text = "\n".join(line for line in text.splitlines() if "](../../README.md)" not in line)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"<[^>\n]+>|`[^`\n]*`", "", text)
    return len(re.findall(r"[A-Za-z]+(?:[’'-][A-Za-z]+)*", text))


def public_files(root):
    return {path.relative_to(root) for folder in ("docs", "appendix", "code", "assets/practice")
            for path in (root / folder).rglob("*") if path.is_file() and "__pycache__" not in path.parts}


def verify():
    expected, actual = public_files(ROOT), public_files(EN)
    assert actual == expected, f"Edition files differ: {actual ^ expected}"
    en_index = (EN / "README.md").read_text()
    rows = ROW.findall(en_index)
    chapter_paths = re.findall(r"^\| \[[^\]]+\]\((docs/[^)]+)\) \|", (ROOT / "README.md").read_text(), re.M)
    assert [r[2] for r in rows] == chapter_paths, "Check English chapter numbering and order"
    total = 0
    for n, (label, number, path, printed_count) in enumerate(rows, 1):
        page = EN / path
        assert int(number) == n and page.read_text().splitlines()[0] == "# " + label, path
        count = word_count(page)
        assert count == int(printed_count.replace(",", "")), f"Chapter word count: {path}"
        total += count
    if rows:
        assert f"· {len(rows)} {'chapter' if len(rows) == 1 else 'chapters'} · {total:,} words" in en_index, "Refresh English edition total"
    else:
        assert not any((EN / "docs").rglob("*.md")), "Unlisted manuscript pages"
    for path in actual | {Path("README.md")}:
        if path.suffix != ".md":
            continue
        text = (EN / path).read_text()
        source = (ROOT / path).read_text()
        for link in LINK.findall(text):
            if "://" in link or link.startswith("mailto:"):
                continue
            file, _, fragment = unquote(link).partition("#")
            target = ((EN / path).parent / file).resolve() if file else EN / path
            assert target.exists(), f"{path}: {link}"
            if fragment:
                assert f'id="{fragment}"' in target.read_text(), f"{path}: {fragment}"
        assert text.count("<details") == source.count("<details"), f"{path}: folded answers/terms"
        anchors = lambda md: set(re.findall(r'id="([\w-]+)"', md))
        assert anchors(source) <= anchors(text), f"{path}: missing deep links"
        if path.name == "glossary.md":
            ids = lambda md: re.findall(r'id="(term-[\w-]+)"', md)
            assert sorted(ids(source)) == sorted(ids(text)), "Glossary entries differ"
        if str(path) in chapter_paths:
            assert len(re.findall(r"^## ", text, re.M)) == len(re.findall(r"^## ", source, re.M)), f"{path}: sections"
            assert text.count("```mermaid") == source.count("```mermaid"), f"{path}: diagrams"
            external = lambda md: {x.replace("docs.python.org/zh-cn/", "docs.python.org/").replace("https://gradient.franklyn.design/zh-cn/", "https://gradient.franklyn.design/en/") for x in LINK.findall(md) if x.startswith("https://")}
            assert external(source) <= external(text), f"{path}: missing sources {external(source)-external(text)}"
    if (EN / "docs/00-guide/00-03-self-check.md").exists():
        quiz = (EN / "docs/00-guide/00-03-self-check.md").read_text()
        keys = re.findall(r"^Answer ([AB])\.", quiz, re.M)
        orig = (ROOT / "docs/00-guide/00-03-self-check.md").read_text()
        assert keys == re.findall(r"^选 ([AB])。", orig, re.M) and len(keys) == 10
    print(f"English edition checked: {len(rows)} chapters, {total:,} words and {len(actual)} companion files.")


if __name__ == "__main__":
    verify()
