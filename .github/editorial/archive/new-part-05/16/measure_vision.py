"""python measure_vision.py MODEL_DIR OUTPUT_DIR -- writes the pictures and decoded replies."""
import argparse
import json
from pathlib import Path

import torch
from PIL import Image, ImageDraw, ImageFont
from transformers import AutoModelForVision2Seq, AutoProcessor


def test_images():
    coins = Image.new("RGB", (384, 384), "white")
    draw = ImageDraw.Draw(coins)
    for row in (80, 190, 300):
        for col in (80, 190, 300):
            draw.ellipse((col-24, row-24, col+24, row+24), fill="black")
    yield "dots", coins, "How many black circles are there? Answer with a number only.", "9"
    for size in (12, 72):
        label = Image.new("RGB", (384, 384), "white")
        draw = ImageDraw.Draw(label)
        draw.text((192, 192), "5728", font=ImageFont.load_default(size=size),
                  anchor="mm", fill="black")
        yield "label-" + str(size), label, "Read the four digits. Answer with the digits only.", "5728"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(4)
    model = AutoModelForVision2Seq.from_pretrained(args.model, torch_dtype=torch.float32,
                                                    attn_implementation="eager").eval()
    processor = AutoProcessor.from_pretrained(args.model)
    results = []
    for key, image, question, reference in test_images():
        image.save(args.out / (key + ".png"))
        messages = [{"role": "user", "content": [{"type": "image"}, {"type": "text", "text": question}]}]
        prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
        inputs = processor(text=prompt, images=[image], return_tensors="pt")
        with torch.inference_mode():
            sequence = model.generate(**inputs, do_sample=False, max_new_tokens=12)
        new_ids = sequence[0, inputs["input_ids"].shape[1]:].tolist()
        answer = processor.tokenizer.decode(new_ids, skip_special_tokens=True)
        results.append(dict(image=key+".png", question=question, reference=reference,
                            new_token_ids=new_ids, answer=answer))
    (args.out / "observations.json").write_text(json.dumps(results, ensure_ascii=False, indent=2)+"\n")
