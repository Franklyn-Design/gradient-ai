# Sampling experiment · 5 December 2026 UTC

The model is the Qwen2.5-0.5B base model in the INT8 ONNX export used by Chapter 1. No chat template, sampling filter, logit penalty, or trailing space was applied. The inputs were exactly `我饿了，想吃` and `I'm hungry and I'd like to eat`. [Pinned files](https://huggingface.co/onnx-community/Qwen2.5-0.5B/tree/bae5ceaee026f0d0592858b2bd27645a06f19c42)

Use Python 3.12, NumPy 2.3.5, ONNX Runtime 1.32.0 (CPU provider, four intra-op threads), and tokenizers 0.23.3. Put the pinned `onnx/model_int8.onnx` in a directory as `model.onnx` alongside `tokenizer.json`. Run the following from the book repository's root.

```sh
python .github/editorial/archive/part-01-sampling/measure.py /path/to/weights .
```

The script uses the Chapter 1 input and empty-cache layout. It saves the final-position scores as 151,936 little-endian IEEE 754 float32 values in tokenizer ID order for each language. The output files preserve all scores, including 271 padded output positions without a tokenizer entry. For scoring and sampling we retained those positions to match Chapter 1's denominator. The shared JSON maps positions to single-token decoded strings or null. A missing label is shown by ID. A byte fragment that cannot be rendered alone in Unicode is also identified by ID.

For each positive temperature T, subtract the highest score from every score, divide each difference by T, exponentiate, then divide by the sum over all positions. The browser draws from the full cumulative weights in double precision. Its chart shows the top five individual shares and the total of the remainder. Zero has a separate deterministic rule, selecting the maximum score (lower ID if tied). Every click draws ten independent next pieces at the same fixed prefix. Draws use browser randomness without a fixed seed. The last three batches remain visible.

| Input | T | First ID | First share | Outside top five |
|---|---|---|---|---|
| Chinese | 0.2 | 27442 | 89.7363% | 0.3424% |
| Chinese | 1.0 | 27442 | 11.1487% | 69.9075% |
| Chinese | 1.8 | 27442 | 1.1313% | 96.0794% |
| English | 0.2 | 264 | 32.9625% | 0.0687% |
| English | 1.0 | 264 | 11.6330% | 50.2492% |
| English | 1.8 | 264 | 1.2503% | 94.2969% |

At T=1 the script checks IDs and probabilities against Chapter 1's two archived `continuations.json` files at their published precision (four decimal places in percent). Values for the chart come from the raw binary scores. No probability was inferred from a ten-draw sample or reconstructed from the top five.

| File | SHA-256 |
|---|---|
| model.onnx | ee7722d911efa7f7a6e12a13680216793bd3e8a6cfa4ec7b4416cbf04dc727df |
| tokenizer.json | a8506e7111b80c6d8635951a02eab0f4e1a8e4e5772da83846579e97b16f61bf |
| docs/01-continuations/sampling.f32 | 1b9c8ba6bbfa6719c78deb310f9286e91371b4c9b2bb4a0602933675349897d2 |
| en/docs/01-continuations/sampling.f32 | 437111f4d0bc3e71b404b5513c9e8206bb86ed529d05d1fdd80cee52f3685d03 |
| assets/experiments/sampling-labels.json | ff0b8e94a3da4a315a0342b41f9ec41090c2f12626d5e5625e577e13b08ca5e0 |
