"""Rebuild the two first-position score vectors and their shared display labels.

Run: python measure.py DIRECTORY_WITH_WEIGHTS REPOSITORY_ROOT
The pinned model and environment are specified in observations.md beside this script.
"""
import argparse
import json
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("weights", type=Path)
    parser.add_argument("root", type=Path)
    args = parser.parse_args()
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    session = ort.InferenceSession(str(args.weights / "model.onnx"), options,
                                   providers=["CPUExecutionProvider"])
    tokenizer = Tokenizer.from_file(str(args.weights / "tokenizer.json"))
    empty_cache = {entry.name: np.empty((1, 2, 0, 64), np.float32)
                   for entry in session.get_inputs() if entry.name.startswith("past_key_values.")}
    prompts = {"": "我饿了，想吃", "en": "I'm hungry and I'd like to eat"}

    for edition, prefix in prompts.items():
        ids = tokenizer.encode(prefix, add_special_tokens=False).ids
        feed = dict(empty_cache, input_ids=np.array([ids], np.int64),
                    attention_mask=np.ones((1, len(ids)), np.int64),
                    position_ids=np.arange(len(ids), dtype=np.int64)[None, :])
        scores = session.run(["logits"], feed)[0][0, -1]
        directory = args.root / edition / "docs/01-continuations"
        directory.mkdir(parents=True, exist_ok=True)
        scores.astype("<f4").tofile(directory / "sampling.f32")

        ranked = np.argsort(-scores, kind="stable")[:5]
        # 1.0 must reproduce the three Chapter 1 observations for this prompt.
        reference = json.loads((directory / "continuations.json").read_text())["measurements"][0]
        for temperature in (0.2, 1.0, 1.8):
            logits = scores.astype(np.float64)
            weights = np.exp((logits - logits.max()) / temperature)
            percents = 100 * weights / weights.sum()
            if temperature == 1.0:
                for index, previous in zip(ranked, reference):
                    assert int(index) == previous["id"]
                    assert abs(percents[index] - previous["percent"]) < 0.000051
            print(prefix, len(scores), temperature, np.round(percents[ranked], 4),
                  "other", round(100 - percents[ranked].sum(), 4))

    # The export pads the output dimension beyond the defined tokenizer IDs.
    # Keep the padding in the score vectors just as in Chapter 1. The UI labels
    # sampled undefined slots by ID. An incomplete UTF-8 character also keeps its ID.
    labels = [tokenizer.decode([i], skip_special_tokens=False) if tokenizer.id_to_token(i)
              is not None else None for i in range(len(scores))]
    directory = args.root / "assets/experiments"
    directory.mkdir(parents=True, exist_ok=True)
    (directory / "sampling-labels.json").write_text(
        json.dumps(labels, ensure_ascii=False, separators=(",", ":")) + "\n")


if __name__ == "__main__":
    main()
