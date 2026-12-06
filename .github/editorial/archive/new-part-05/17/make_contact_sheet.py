"""Render selected displayed states and the three vision inputs for both language editions."""
import base64
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[5]
data = (root / "assets/reading-labs/denoising-frames.js").read_text()
frames = json.loads(data.split(" = ", 1)[1].strip().rstrip(";"))
font = ImageFont.load_default(size=21)
sheet = Image.new("RGB", (516, 304), "#ffffff")
draw = ImageDraw.Draw(sheet)
for col, step in enumerate((0, 4, 8, 16)):
    draw.text((96 + 116 * col, 18), str(step), font=font, fill="black", anchor="mm")
for row, seed in enumerate((7, 2)):
    run = next(x for x in frames["runs"] if x["seed"] == seed)
    draw.text((21, 93 + 130 * row), str(seed), font=font, fill="black", anchor="mm")
    for col, step in enumerate((0, 4, 8, 16)):
        state = Image.frombytes("L", (16, 16), base64.b64decode(run["frames"][step]["pixels"]))
        state = state.resize((112, 112), Image.Resampling.NEAREST)
        sheet.paste(state, (40 + 116 * col, 38 + 130 * row))

inputs = root / ".github/editorial/archive/new-part-05/16"
triptych = Image.new("RGB", (1156, 384), "#b8b8b8")
for col, name in enumerate(("dots", "label-12", "label-72")):
    with Image.open(inputs / (name + ".png")) as img:
        triptych.paste(img, (386 * col, 0))
for section in ("docs", "en/docs"):
    target = root / section / "05-media"
    sheet.save(target / "denoising-steps.png", optimize=True)
    triptych.save(target / "vision-inputs.png", optimize=True)
