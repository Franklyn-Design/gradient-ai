"""Rebuild the chapter's bilingual next-token observations from the pinned ONNX export.

Run with a directory containing model_int8.onnx (named model.onnx) and tokenizer.json
from https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42
and a second directory in which to place the two JSON results.
"""
import json
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

weights, output = map(Path, sys.argv[1:])
opts = ort.SessionOptions()
opts.intra_op_num_threads = 4
session = ort.InferenceSession(str(weights / "model.onnx"), opts, providers=["CPUExecutionProvider"])
tokenizer = Tokenizer.from_file(str(weights / "tokenizer.json"))
empty_cache = {i.name: np.empty((1, 2, 0, 64), np.float32)
               for i in session.get_inputs() if i.name.startswith("past_key_values.")}
prompts = {
    "zh": ["我饿了，想吃", "床前明月光，疑是地上", "会议改到明天下午"],
    "en": ["I'm hungry and I'd like to eat", "To be or not to", "The meeting has been moved to tomorrow afternoon at"],
}


def observe(ids):
    feed = dict(empty_cache, input_ids=np.array([ids], np.int64),
                attention_mask=np.ones((1, len(ids)), np.int64),
                position_ids=np.arange(len(ids), dtype=np.int64)[None, :])
    logits = session.run(["logits"], feed)[0][0, -1].astype(np.float64)
    probs = np.exp(logits - logits.max())
    probs /= probs.sum()
    top = np.argsort(-probs)[:3]
    return [{"id": int(i), "text": tokenizer.decode(ids + [int(i)], skip_special_tokens=False),
             "percent": round(float(probs[i]) * 100, 4)} for i in top]


for lang, samples in prompts.items():
    encoded = [tokenizer.encode(p, add_special_tokens=False).ids for p in samples]
    measurements = [observe(ids) for ids in encoded]
    print(lang, list(zip(samples, measurements)), flush=True)
    tree = {}

    def branch(ids, key):
        if len(key) == 6:
            return
        options = observe(ids) if key else measurements[0]
        tree[key] = options
        for j, choice in enumerate(options):
            if choice["id"] != 151643:  # Qwen base model end of text
                branch(ids + [choice["id"]], key + str(j))

    branch(encoded[0], "")
    data = dict(prompts=samples, measurements=measurements, tree=tree)
    (output / (lang + ".json")).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
