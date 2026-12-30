# Usage (from repo root):  python scripts/home-bg/process.py
# Put Gemini images in scripts/home-bg/raw/ named inventory.png, lims.png, hms.png (.jpg also fine).
# Crops 9% off the bottom and right edges (removes the Gemini watermark), resizes to 1920x1080 and writes public/images/home/<name>-still.jpg
import os, sys
from PIL import Image
root = os.path.join(os.path.dirname(__file__), "..", "..")
raw = os.path.join(os.path.dirname(__file__), "raw")
out = os.path.join(root, "public", "images", "home")
for name in ("inventory", "lims", "hms"):
    src = next((os.path.join(raw, name + e) for e in (".png", ".jpg", ".jpeg", ".webp") if os.path.exists(os.path.join(raw, name + e))), None)
    if not src:
        print("skip (no file):", name); continue
    im = Image.open(src).convert("RGB"); w, h = im.size
    im = im.crop((0, 0, int(w * 0.91), int(h * 0.91))).resize((1920, 1080), Image.LANCZOS)
    im.save(os.path.join(out, name + "-still.jpg"), quality=82, optimize=True, progressive=True)
    print("done:", name, (w, h))
