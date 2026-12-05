# Fact checks and reproducibility

[ViT](https://arxiv.org/abs/2010.11929) analyses an image classifier that projects patches; it does not establish a shared text vocabulary for every modality. [Whisper](https://proceedings.mlr.press/v202/radford23a.html) conditions text decoding on encoded audio features. [Koenecke et al.](https://doi.org/10.1145/3630106.3658996) relate unsupported transcripts to a greater share of non-vocal time in their Whisper sample; associations do not diagnose the cause of any individual invented line. Recheck a small local pinned vision-language model on a count and an exact digit string; record inputs, reference and actual outputs. Do not generalize this to the state of a commercial product.

## Pinned visual check, 5 December 2026 UTC

Three independent one-image, one-user-turn requests to [SmolVLM-256M-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-256M-Instruct/tree/d039ab0d4b9311b617e8ffec1d06c8464364aeb3), model files from revision d039ab0d4b9311b617e8ffec1d06c8464364aeb3. Python 3.12.14, torch 2.6.0+cpu, torchvision 0.21.0+cpu, transformers 4.49.0, Pillow 11.3.0, float32 CPU, four threads, eager attention. Default pinned processor and chat template; greedy generation, no sampling, up to 12 new tokens. The bundled PIL default font is used for both sizes. No real recording, personal information, or commercial assistant was tested. The two book editions report the same English model prompts.

Download that snapshot (JSON configs, tokenizer files and model.safetensors). In an environment with the versions above, run the included script, which creates each PNG and then passes it to the model:

```sh
HF_HUB_OFFLINE=1 python measure_vision.py /path/to/snapshot /tmp/vision-repeat
cmp observations.json /tmp/vision-repeat/observations.json
```

Three unaltered outputs and new token IDs are in observations.json. The dot count was 7 for a target of 9. For both font sizes the model correctly returned 5728. This is a narrow capability check for one openly available model and these specific stimuli.
