"""Refresh the README's chapter lengths; without --write, check the printed figures."""
import argparse
import re
from pathlib import Path

CHAPTER = re.compile(r"^\| (\[[^\]]+\]\((docs/\d\d-[^/)]+/[^)]+\.md)\)) \| (.*?) \|(?: [\d,]+ \|)?$", re.M)


def han_count(path):
    source = path.read_text()
    source = re.sub(r"^`{3,}[^\n]*\n.*?^`{3,}\s*$", "", source, flags=re.M | re.S)
    # Chapter navigation always includes the book's root README.
    lines = [line for line in source.splitlines() if "](../../README.md)" not in line]
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", "\n".join(lines))
    text = re.sub(r"<[^>\n]+>|`[^`\n]*`", "", text)
    return len(re.findall(r"[\u3400-\u4dbf\u4e00-\u9fff]", text))


def refresh(text):
    counts = []

    def add_count(match):
        count = han_count(Path(match[2]))
        counts.append(count)
        return f"| {match[1]} | {match[3]} | {count:,} |"

    text = CHAPTER.sub(add_count, text)
    if not counts:
        if any(Path("docs").glob("[0-9][0-9]-*/*.md")):
            raise ValueError("目录中没有正文章节")
        return text
    parts = len(re.findall(r"^## 第[^　 ]+部[　 ]", text, re.M))
    words = sum(counts) / 10000
    text, matches = re.subn(r"^\*\*本版篇幅\*\*.*$",
        f"**本版篇幅**　{parts} 部 · {len(counts)} 章 · 正文约 {words:.1f} 万字（仅计汉字）", text, flags=re.M)
    if matches != 1:
        raise ValueError("请核对本版篇幅一栏")
    return text


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    path = Path("README.md")
    old = path.read_text()
    new = refresh(old)
    if args.write:
        path.write_text(new)
    elif old != new:
        raise SystemExit("篇幅已变，请运行 python .github/scripts/book_extent.py --write")
