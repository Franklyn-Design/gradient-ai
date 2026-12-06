"""Rebuild the book's standalone English audio clips with FFmpeg and CMU Flite."""
import json
import re
import subprocess
from tempfile import TemporaryDirectory
from pathlib import Path

DIST = Path(__file__).resolve().parents[1] / "dist"
OUTPUT = DIST / "assets" / "pronunciation"

# Match the glossary's readings, including RAG as a word and MoE as initials.
READINGS = {
    "AI": "A I", "API": "A P I", "CPU": "C P U", "DL": "D L",
    "GPU": "G P U", "LLM": "L L M", "LSTM": "L S T M", "ML": "M L",
    "MoE": "M O E", "RNN": "R N N", "RAG": "rag", "Open Source AI": "open source A I",
    "NumPy": "numb pie", "PyTorch": "pie torch", "Softmax": "soft max",
    "RLHF": "R L H F",
    "Backpropagation": "back propagation", "Reranking": "ree ranking",
}


def main():
    glossary = (DIST / "book/en/appendix/glossary.md").read_text()
    entries = re.findall(r'<a id="term-([\w-]+)"></a>\s*### ([^\n]+)', glossary)
    if not entries or len(entries) != glossary.count('id="term-') or len(dict(entries)) != len(entries):
        raise ValueError("Each glossary entry must have one unique ID and one English title.")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as tmp:
        for slug, title in entries:
            # Keep the text separate from FFmpeg's filter syntax.
            (Path(tmp) / "term.txt").write_text(READINGS.get(title, title))
            subprocess.run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
                "-i", "flite=textfile=term.txt:voice=slt", "-c:a", "libmp3lame", "-q:a", "3",
                str(OUTPUT / (slug + ".mp3")),
            ], cwd=tmp, check=True)
    contents = json.dumps(dict(entries), ensure_ascii=False, indent=2)
    (OUTPUT / "terms.js").write_text("export default " + contents + ";\n")


if __name__ == "__main__":
    main()
