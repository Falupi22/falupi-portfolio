"""Generates the PNG icons and the Open Graph image in /public.
Run again after changing colors or text:  python tools/make_images.py
Needs Pillow (pip install pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

PUBLIC = Path(__file__).resolve().parent.parent / "public"
NAVY, BLUE, SKY, WHITE = (10, 31, 68), (29, 78, 216), (56, 189, 248), (255, 255, 255)


def font(size, bold=True):
    for name in (["arialbd.ttf", "DejaVuSans-Bold.ttf"] if bold else ["arial.ttf", "DejaVuSans.ttf"]):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def gradient(w, h):
    img = Image.new("RGB", (w, h), NAVY)
    px = img.load()
    for y in range(h):
        for x in range(w):
            t = (x / w * 0.6 + y / h * 0.4)
            px[x, y] = tuple(int(BLUE[i] * (1 - t) + NAVY[i] * t) for i in range(3))
    return img


def icon(size):
    img = gradient(size, size)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=size // 5, fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    d = ImageDraw.Draw(out)
    f = font(int(size * 0.44))
    d.text((size / 2, size / 2), "TF", font=f, fill=WHITE, anchor="mm")
    return out


for s, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
    icon(s).save(PUBLIC / name)

W, H = 1200, 630
og = gradient(W, H).convert("RGBA")
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([800, -150, 1350, 400], fill=SKY + (110,))
gd.ellipse([-200, 380, 350, 900], fill=(96, 165, 250, 90))
og = Image.alpha_composite(og, glow.filter(ImageFilter.GaussianBlur(80)))
d = ImageDraw.Draw(og)
d.rounded_rectangle([80, 90, 200, 210], radius=26, fill=WHITE)
d.text((140, 150), "TF", font=font(56), fill=BLUE, anchor="mm")
d.text((80, 280), "Tal Frumkin", font=font(92), fill=WHITE)
d.text((80, 400), "Full-Stack Developer · Copywriter · Poet", font=font(40, False), fill=(219, 234, 254))
d.text((80, 520), "github.com/Falupi22", font=font(30, False), fill=(125, 211, 252))
og.convert("RGB").save(PUBLIC / "og.png", optimize=True)
print("images written to", PUBLIC)
