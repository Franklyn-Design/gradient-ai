"""Prepare one edition in isolation, collect independent reviews, then stage it."""
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from check_glossary import check

ROOT = Path(__file__).resolve().parents[1]
NOTES = ["outline.md", "terms.md", "selfcheck.md", "glossary-update.md", "changes.md"]
PUBLIC = ["README.md", "ROADMAP.md", "CONTRIBUTING.md", "progress.md"]
DIRECTORIES = ["docs", "code", "appendix", "assets"]
GUIDELINES = (ROOT / "editorial/chatgpt_master_spec.md").read_text()
TASKS = dict(re.findall(r'^\| (\d\d-\d\d) \| ([^|]+?) \|', GUIDELINES, re.M))
TASKS.update(terms="全书术语依赖表和术语总览初稿，按手册第 2 步", navigation="仓库导览、完整目录、学习路线图和贡献指南，按手册第 3 步")
LIMIT = 3


def read(path):
    return path.read_text(encoding="utf-8")


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def snapshot(root):
    files = [root / name for name in PUBLIC if (root / name).is_file()]
    for name in DIRECTORIES:
        folder = root / name
        if folder.is_symlink():
            raise ValueError(f"目录不能是符号链接 {folder}")
        files.extend(p for p in folder.rglob("*") if p.is_file() or p.is_symlink())
    result = {}
    for path in files:
        if path.is_symlink() or not path.resolve().is_relative_to(root.resolve()):
            raise ValueError(f"无效路径 {path}")
        result[path.relative_to(root).as_posix()] = path.read_bytes()
    return result


def digest(files):
    hashes = {key: hashlib.sha256(value).hexdigest() for key, value in sorted(files.items())}
    return hashlib.sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()


def role(name):
    return read(ROOT / f"editorial/roles/{name}.md")


def invoke(directory, prompt, result, writable=False, schema=None, search=False):
    args = ["codex"]
    if search:
        args.append("--search")
    args += ["exec", "--ephemeral", "--skip-git-repo-check", "--sandbox",
             "workspace-write" if writable else "read-only", "-C", str(directory), "-o", str(result)]
    if schema:
        args += ["--output-schema", str(schema)]
    subprocess.run([*args, "-"], input=prompt, text=True, check=True, timeout=2700)
    if not result.is_file() or not read(result).strip():
        raise ValueError("对话未返回结果")


def review(name, prompt, directory, record):
    schema = record / "review-schema.json"
    write_json(schema, {"type": "object", "properties": {
        "decision": {"type": "string", "enum": ["pass", "revise"]},
        "report": {"type": "string"}}, "required": ["decision", "report"], "additionalProperties": False})
    path = record / f"{name}.json"
    invoke(directory, role(name) + "\n" + prompt, path, schema=schema, search=name == "expert")
    feedback = json.loads(read(path))
    if feedback.get("decision") not in {"pass", "revise"} or not feedback.get("report", "").strip():
        raise ValueError("审稿结论或报告缺失")
    return feedback


def reader_section(markdown):
    lines = []
    fence = ""
    for line in markdown.splitlines():
        marker = re.match(r'^\s*(`{3,}|~{3,})', line)
        if marker and not fence:
            fence = marker[1]
        elif fence and line.strip().startswith(fence) and not line.strip().strip(fence[0]):
            fence = ""
        elif not fence and re.match(r'^#{1,6}\s+.*(?:进阶|专家视角)', line):
            break
        lines.append(line)
    return "\n".join(lines)


def validate_task(task, changed):
    if task in {"terms", "navigation"}:
        required = {"appendix/glossary.md", "progress.md"} if task == "terms" else {"README.md", "ROADMAP.md", "CONTRIBUTING.md"}
        if not required <= changed.keys():
            raise ValueError("缺少任务交付物 " + ", ".join(sorted(required - changed.keys())))
        return
    articles = [p for p in changed if p.startswith("docs/")]
    if len(articles) != 1 or not re.fullmatch(rf'docs/{task[:2]}-[a-z0-9-]+/{task}-[a-z0-9-]+\.md', articles[0]):
        raise ValueError("每次必须交付指定编号的一篇文章")


def produce(task, logdir):
    archive = ROOT / "editorial/archive" / task
    if archive.exists():
        print(f"{task} 已归档")
        return
    logdir.mkdir(parents=True, exist_ok=True)
    before = snapshot(ROOT)
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp) / "book"
        work.mkdir()
        for path, content in before.items():
            target = work / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
        (work / "editorial").mkdir()
        for filename in ["chatgpt_master_spec.md", "workflow_prompts.md"]:
            shutil.copy(ROOT / "editorial" / filename, work / "editorial")
        shutil.copy(ROOT / "AGENTS.md", work)
        (work / "handoff").mkdir()
        reader_room = Path(tmp) / "reader"
        reader_room.mkdir()
        feedback = ""
        for attempt in range(1, LIMIT + 1):
            record = logdir / f"round-{attempt}"
            record.mkdir()
            instruction = (f"任务 {task} {TASKS[task]}。直接在当前目录编辑交付物。先写 handoff/outline.md 和 terms.md"
                           "（两者均在 handoff/ 下），再写稿件。最后在 handoff/ 下保存 selfcheck.md、"
                           "glossary-update.md、changes.md。保留已有材料。需要时更新 progress.md 的术语依赖表。"
                           "分部末篇同时完成手册第 8 步。此次只更新本任务的读者文件；已做的代码验收记入自检。")
            invoke(work, role("writer") + "\n" + instruction + "\n" + feedback,
                   record / "writer.md", writable=True, search=True)
            after = snapshot(work)
            if before.keys() - after.keys():
                raise ValueError("稿件删除了已有文件")
            changed = {p: data for p, data in after.items() if before.get(p) != data}
            for filename in NOTES:
                source = work / "handoff" / filename
                if not source.is_file() or source.is_symlink() or not read(source).strip():
                    raise ValueError(f"缺少交接记录 {filename}")
                shutil.copy(source, record)
            try:
                validate_task(task, changed)
                progress = work / "progress.md"
                marker = "## 已出版篇目"
                contents = read(progress)
                entry = f"- [{task} {TASKS[task]}](editorial/archive/{task})"
                if marker not in contents:
                    contents += "\n" + marker + "\n"
                if entry not in contents.splitlines():
                    progress.write_text(contents.replace(marker, marker + "\n\n" + entry, 1))
                changed["progress.md"] = progress.read_bytes()
                errors = check(work)
            except ValueError as error:
                errors = [str(error)]
            fingerprint = digest(changed)
            write_json(record / "version.json", {"task": task, "sha256": fingerprint, "files": sorted(changed)})
            if errors:
                feedback = "自动检查退回，请修订并再次自查。\n" + "\n".join(errors)
                (record / "checks.txt").write_text(feedback)
                continue
            pages = [p for p in sorted(changed) if p.endswith(".md") and p != "progress.md"]
            if task not in {"navigation", "terms"}:
                pages = [p for p in pages if p.startswith("docs/")]
            excerpt = "\n\n".join(reader_section(read(work / p)) for p in pages)
            if not excerpt.strip():
                raise ValueError("没有可送审的入门内容")
            initial = review("reader", "只阅读以下稿件，不调用工具。\n" + excerpt, reader_room, record)
            final = review("expert", f"任务 {task}。检查当前目录的全文及配套文件 {sorted(changed)}。"
                           f"读 handoff/ 下的交接材料。初审报告如下。\n{json.dumps(initial, ensure_ascii=False)}",
                           work, record)
            if initial["decision"] == final["decision"] == "pass":
                if snapshot(ROOT) != before or digest({p: (work / p).read_bytes() for p in changed}) != fingerprint:
                    raise ValueError("送审后版本有变化")
                for path, data in changed.items():
                    target = ROOT / path
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(data)
                shutil.copytree(logdir, archive)
                return
            feedback = "依次处理初审与终审意见。\n" + json.dumps([initial, final], ensure_ascii=False)
        raise RuntimeError(f"{LIMIT} 轮内未通过，保留审稿记录，暂停发布。")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("task", choices=sorted(TASKS))
    parser.add_argument("--records", type=Path, required=True)
    options = parser.parse_args()
    produce(options.task, options.records.resolve())
