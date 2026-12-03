"""Generates the PNG icons and the Open Graph (link preview) image in /public.
Run again after changing colors or text:  python tools/make_images.py
Needs Pillow (pip install pillow). Colors match the tokens in src/styles/global.css."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path(__file__).resolve().parent.parent / "public"
BLUE, INK, WHITE = (26, 92, 255), (10, 22, 51), (255, 255, 255)
GRID = (255, 255, 255, 30)

NAME = "Tal Frumkin"
SLOGAN = ["Fast.", "Simple.", "Zero engagement."]
FOOT = "Full-stack developer · Copywriter · Poet   /   github.com/Falupi22"


def font(size, kind="bold"):
    names = {
        "serif": ["georgiab.ttf", "timesbd.ttf", "DejaVuSerif-Bold.ttf"],
        "bold": ["arialbd.ttf", "DejaVuSans-Bold.ttf"],
        "mono": ["consola.ttf", "cour.ttf", "DejaVuSansMono.ttf"],
    }[kind]
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def grid(img, step):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    w, h = img.size
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=GRID)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=GRID)
    return Image.alpha_composite(img, layer)


def icon(size):
    img = Image.new("RGBA", (size, size), BLUE + (255,))
    d = ImageDraw.Draw(img)
    d.text((size / 2, size / 2), "TF", font=font(int(size * 0.42), "mono"), fill=WHITE, anchor="mm")
    return img


for s, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
    icon(s).save(PUBLIC / name)

W, H = 1200, 630
og = grid(Image.new("RGBA", (W, H), BLUE + (255,)), 56)
d = ImageDraw.Draw(og)
d.text((72, 64), NAME.upper(), font=font(26, "mono"), fill=WHITE)
d.line([(72, 108), (W - 72, 108)], fill=(255, 255, 255, 120), width=2)
y = 140
big = font(118, "serif")
for i, line in enumerate(SLOGAN):
    if i == len(SLOGAN) - 1:
        box = d.textbbox((72, y), line, font=big)
        d.rectangle([box[0] - 14, box[1] - 12, box[2] + 14, box[3] + 16], fill=WHITE)
        d.text((72, y), line, font=big, fill=BLUE)
    else:
        d.text((72, y), line, font=big, fill=WHITE)
    y += 128
d.rectangle([0, H - 64, W, H], fill=INK)
d.text((72, H - 32), FOOT, font=font(24, "mono"), fill=WHITE, anchor="lm")
og.convert("RGB").save(PUBLIC / "og.png", optimize=True)
print("images written to", PUBLIC)
