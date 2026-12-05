"""Verify the two reviews and exact reader-facing bytes in a staged or committed edition."""
import argparse
import hashlib
import json
import subprocess
from pathlib import PurePosixPath

PUBLIC = {"README.md", "ROADMAP.md", "CONTRIBUTING.md"}
SECTIONS = {"docs", "code", "appendix", "assets", "en"}
NOTES = ("outline.md", "terms.md", "selfcheck.md", "glossary-update.md", "changes.md")


def git(*args):
    return subprocess.check_output(["git", *args])


def sha(data):
    return hashlib.sha256(data).hexdigest()


def validate(base, head, describe):
    revision = [base, head] if head else ["--cached", base]
    changed = git("diff", "--name-only", "--no-renames", "-z", *revision).decode().split("\0")
    changed = [PurePosixPath(name) for name in changed if name]
    public = sorted(p.as_posix() for p in changed if p.as_posix() in PUBLIC or p.parts[0] in SECTIONS)
    prefix = (head or "") + ":"

    def read(path):
        return git("show", prefix + str(path))

    deleted = set(git("diff", "--diff-filter=D", "--no-renames", "--name-only", "-z", *revision).decode().split("\0"))
    files = {name: None if name in deleted else sha(read(name)) for name in public}
    version = sha(json.dumps(files, ensure_ascii=False, sort_keys=True).encode())
    if describe:
        print(json.dumps({"files": files, "version": version}, ensure_ascii=False, indent=2))
        return
    records = [p for p in changed if p.parent.parent == PurePosixPath(".github/editorial/archive")
               and p.name == "publication.json"
               and not git("ls-tree", base, "--", str(PurePosixPath("editorial/archive") / p.parent.name / p.name)).strip()]
    if not files and not records:
        return
    if len(records) != 1 or not files:
        raise ValueError("每次出版需一份新的 publication.json 与对应的内容改动")
    path = records[0]
    if git("ls-tree", "-r", "--name-only", base, "--", str(path.parent)).strip():
        raise ValueError("此批次已有归档，请核对任务进度")
    record = json.loads(read(path))
    if record["files"] != files or record["version"] != version:
        raise ValueError("送审版本与待发布文件不符")
    reviews = {}
    for role in ("reader", "expert"):
        review = json.loads(read(path.parent / (role + ".json")))
        if review["decision"] != "pass" or review["version"] != version:
            raise ValueError(f"{role} 尚未通过此版本")
        if not review["agent"].strip() or not review["report"].strip():
            raise ValueError(f"{role} 缺少子 Agent 身份或审稿原文")
        reviews[role] = review
    if reviews["reader"]["agent"] == reviews["expert"]["agent"]:
        raise ValueError("两份审稿意见必须来自不同子 Agent")
    if reviews["expert"]["reader_report_sha256"] != sha(reviews["reader"]["report"].encode()):
        raise ValueError("终审所依据的初审意见不符")
    for note in NOTES:
        if not read(path.parent / note).strip():
            raise ValueError(f"缺少交接内容 {note}")
    print(f"已核验 {len(files)} 个出版文件和两份同版审稿记录")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default="HEAD")
    parser.add_argument("--head")
    parser.add_argument("--describe", action="store_true")
    args = parser.parse_args()
    validate(args.base, args.head, args.describe)
