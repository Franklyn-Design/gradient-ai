"""Run python measure.py BASE_DIR INSTRUCT_DIR > observations.json (CPU, greedy)."""
import json
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

PROMPTS = {
    "zh": ["问：法国的首都是哪里？", "请帮我把这句通知改写得更客气一点：明天早上九点交不出材料，后果自负。"],
    "en": ["Q: What is the capital of France?", "Please make this notice more polite: Get your materials in by nine tomorrow morning or face the consequences."],
}


def generate(session, tokenizer, prompt, chat):
    if chat:
        prompt = ("<|im_start|>system\nYou are Qwen, created by Alibaba Cloud. "
                  "You are a helpful assistant.<|im_end|>\n<|im_start|>user\n"
                  + prompt + "<|im_end|>\n<|im_start|>assistant\n")
    tokens = tokenizer.encode(prompt, add_special_tokens=False).ids
    generated = []
    cache = {i.name: np.empty((1, 2, 0, 64), np.float32) for i in session.get_inputs()
             if i.name.startswith("past_key_values.")}
    total = len(tokens)
    stop = "32-token cap"
    for _ in range(32):
        inputs = dict(cache, input_ids=np.array([tokens], np.int64),
                      attention_mask=np.ones((1, total), np.int64),
                      position_ids=np.arange(total-len(tokens), total, dtype=np.int64)[None, :])
        scores, *states = session.run(None, inputs)
        candidate = int(np.argmax(scores[0, -1]))
        if candidate in (151643, 151645):
            stop = "end token " + str(candidate)
            break
        generated.append(candidate)
        tokens = [candidate]
        total += 1
        cache = dict(zip(cache, states, strict=True))
    return {"input": prompt, "new_token_ids": generated,
            "text": tokenizer.decode(generated, skip_special_tokens=False), "stop": stop}


if __name__ == "__main__":
    results = {}
    for kind, path in zip(("base", "instruct"), sys.argv[1:], strict=True):
        directory = Path(path)
        tokenizer = Tokenizer.from_file(str(directory / "tokenizer.json"))
        options = ort.SessionOptions()
        options.intra_op_num_threads = 4
        session = ort.InferenceSession(str(directory / "model.onnx"), options,
                                       providers=["CPUExecutionProvider"])
        inputs = [i.name for i in session.get_inputs() if i.name.startswith("past_key_values.")]
        outputs = [o.name.replace("present.", "past_key_values.") for o in session.get_outputs()[1:]]
        assert inputs == outputs
        results[kind] = {lang: [generate(session, tokenizer, p, kind == "instruct") for p in prompts]
                         for lang, prompts in PROMPTS.items()}
    print(json.dumps(results, ensure_ascii=False, indent=2))
