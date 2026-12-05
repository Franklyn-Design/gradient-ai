# 查证记录

核对 Kaplan 及 Hoffmann 在特定设置下的计算预算和测试损失；Wei 与 Schaeffer 的行为曲线解释有争议；Carlini 的特定模型记忆实验不推广到任何个人文本。法国首都与通知双语测试同族 Base 与 Instruct 各自正确输入格式，以实测替换占位符并留原始记录。职业练习只记录文本显式线索，分类允许未说明，不能借五次输出推出训练成因。

## 实测复现

2026-12-06 in Asia/Shanghai (2026-12-05 UTC) on Linux x86-64. Python 3.12, NumPy 2.3.5, ONNX Runtime 1.32.0 CPU, tokenizers 0.23.3. Four intra-op threads, INT8 weights, greedy maximum logit, no penalty or sampling, at most 32 new tokens, EOS stops excluded. The Instruct branch uses the repository's no-tools, one-user-turn default chat template including its default system message. The Base branch takes the bare prompt. Both checkpoints and input conventions differ; this is a comparison of normal entry points, not a training ablation. JSON preserves every generated ID and exact decoded text, including leading whitespace. In the book ↵ denotes an actual line break.

Download the pinned tokenizer.json and onnx/model_int8.onnx from each export, saving the latter as model.onnx next to the tokenizer. Install the above package versions, then run from this directory:

```sh
python measure.py /path/to/base /path/to/instruct > fresh.json
python -c "import json; assert json.load(open('fresh.json')) == json.load(open('observations.json'))"
```

- [Base export and pinned revision](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42)
- [Instruct export and pinned revision](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct/tree/22942cb7d7ba4cc81bb4673549ca4d4614469b5e)
- [Kaplan et al.](https://arxiv.org/abs/2001.08361), [Hoffmann et al.](https://arxiv.org/abs/2203.15556), [Wei et al.](https://arxiv.org/abs/2206.07682), [Schaeffer et al.](https://arxiv.org/abs/2304.15004), [Carlini et al.](https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting).
