"""Pack the pinned Qwen2.5-0.5B tokenizer.json for the browser lab.

Usage: python scripts/build_token_lab.py /path/to/tokenizer.json
Upstream: onnx-community/Qwen2.5-0.5B, bae5ceaee026f0d0592858b2bd27645a06f19c42.
The packed table preserves all token IDs and merge ranks. See assets/token-lab/LICENSE.
"""
import argparse
import hashlib
import json
import struct
from pathlib import Path


def build(source):
    raw = source.read_bytes()
    if hashlib.sha256(raw).hexdigest() != "a8506e7111b80c6d8635951a02eab0f4e1a8e4e5772da83846579e97b16f61bf":
        raise ValueError("The supplied tokenizer does not match the pinned revision")
    tokenizer = json.loads(raw)
    model = tokenizer["model"]
    vocab = model["vocab"]
    visible = list(range(33, 127)) + list(range(161, 173)) + list(range(174, 256))
    byte_order = visible + [b for b in range(256) if b not in visible]
    added = {t["content"]: t["id"] for t in tokenizer["added_tokens"]}
    metadata = json.dumps(added, separators=(",", ":")).encode("ascii")
    output = bytearray(struct.pack("<I", len(metadata)) + metadata + bytes(byte_order))
    for rank, merge in enumerate(model["merges"], start=256):
        left, right = merge.split(" ")
        assert vocab[left + right] == rank
        output.extend(struct.pack("<II", vocab[left], vocab[right]))
    target = Path(__file__).resolve().parents[1] / "dist/assets/token-lab/qwen25-bpe.bin"
    target.write_bytes(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tokenizer", type=Path)
    build(parser.parse_args().tokenizer)
