"""Check glossary fields, anchors and term references in reader-facing Markdown."""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

FIELDS = "全称 中文 读音 别名 一句话 小白类比 难度 首次讲解 相关词".split()
TERM = re.compile(r'<a\s+id="(term-[a-z0-9]+(?:-[a-z0-9]+)*)"></a>')
ANCHOR = re.compile(r'<a\s+id="([^"]+)"></a>')
LINK = re.compile(r'!?\[([^\]\n]*)\]\(([^)\n ]+)(?:\s+"[^"]*")?\)')
CODE = re.compile(r'(`+)(.+?)\1')


def check(root):
    glossary = root / "appendix/glossary.md"
    content = glossary.read_text()
    errors, names, anchors = [], {}, set()
    for anchor in ANCHOR.findall(content):
        if anchor in anchors:
            errors.append(f"重复锚点 {anchor}")
        anchors.add(anchor)
        if anchor.startswith("term-") and not re.fullmatch(r'term-[a-z0-9]+(?:-[a-z0-9]+)*', anchor):
            errors.append(f"无效术语锚点 {anchor}")
    entries = TERM.split(content)
    # A carried-over entry receives a chapter backlink when the new edition explains it.
    required = [key for key in FIELDS if key != "首次讲解"]
    for anchor, block in zip(entries[1::2], entries[2::2]):
        title = re.search(r'^### (.+)$', block, re.M)
        fields = dict(re.findall(r'^\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|\s*$', block, re.M))
        if not title:
            errors.append(f"{anchor} 缺少标题")
        for key in required:
            if not fields.get(key, '').strip():
                errors.append(f"{anchor} 缺少{key}")
        aliases = re.split(r'[、，,；;]', fields.get("别名", ""))
        for name in [title[1] if title else "", fields.get("中文", ""), fields.get("全称", ""), *aliases]:
            name = name.strip()
            if name and name not in {"无", "暂无", "—", "-", "无别名"}:
                if name.casefold() in names and names[name.casefold()] != anchor:
                    errors.append(f"别名重复 {name}")
                names[name.casefold()] = anchor
    patterns = []
    for name in sorted(names, key=len, reverse=True):
        left = r'(?<![a-zA-Z0-9_])' if name[0].isascii() and name[0].isalnum() else ''
        right = r'(?![a-zA-Z0-9_])' if name[-1].isascii() and name[-1].isalnum() else ''
        patterns.append(left + re.escape(name) + right)
    terms = re.compile('|'.join(patterns), re.I) if patterns else None
    pages = [*root.glob("*.md"), *root.glob("docs/**/*.md"), *root.glob("code/**/*.md"), *root.glob("appendix/**/*.md")]
    for page in pages:
        if page.name == "AGENTS.md":
            continue
        fence = ''
        for number, line in enumerate(page.read_text().splitlines(), 1):
            stripped = line.lstrip()
            marker = re.match(r'(`{3,}|~{3,})', stripped)
            if marker and not fence:
                fence = marker[1]
                continue
            if fence:
                if stripped.rstrip().startswith(fence) and not stripped.rstrip().strip(fence[0]):
                    fence = ''
                continue
            if stripped.startswith("#"):
                continue
            line = CODE.sub(" ", line)
            loc = f"{page.relative_to(root)}:{number}"
            for link in LINK.finditer(line):
                url = urlsplit(link[2])
                if not url.scheme and not url.netloc and url.path:
                    path = (page.parent / unquote(url.path)).resolve()
                    if not path.exists() or not path.is_relative_to(root):
                        errors.append(f"{loc} 阅读链接没有可达目标 {link[2]}")
                    elif path.is_relative_to(root / ".github"):
                        errors.append(f"{loc} 阅读链接指向维护资料 {link[2]}")
                target, sep, fragment = link[2].partition("#")
                if sep and (target.endswith("glossary.md") or (not target and page == glossary)):
                    destination = (page.parent / target).resolve() if target else page
                    if destination != glossary or fragment not in anchors:
                        errors.append(f"{loc} 无效词条链接 {link[2]}")
                    elif fragment.startswith("term-") and names.get(link[1].casefold(), fragment) != fragment:
                        errors.append(f"{loc} 词条链接目标错误 {link[1]}")
            if page == glossary and re.match(r'^\|\s*(全称|中文|读音|别名)\s*\|', stripped):
                continue
            plain = re.sub(r'<[^>]+>', '', LINK.sub(" ", line))
            if terms:
                for match in terms.finditer(plain):
                    errors.append(f"{loc} 未链接 {match[0]}")
    return errors


if __name__ == "__main__":
    for_error = check(Path.cwd().resolve())
    print("\n".join(for_error) if for_error else "术语检查通过")
    sys.exit(bool(for_error))
