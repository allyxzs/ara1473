#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real page: dark premium dashboard, rose neon #fca5a5,
twin-star reticle whose star spacing follows the separation.
Deterministic: fixed fictional data, no randomness.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")
BG = (18, 6, 8)
CARD = (38, 18, 22)
LINE = (110, 52, 60)
ROSE = (252, 165, 165)
ROSE2 = (248, 113, 113)
AMBER = (251, 191, 36)
TXT = (255, 241, 242)
MUT = (201, 154, 161)


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def glow(draw, cx, cy, r, color):
    for i in range(6, 0, -1):
        rr = r * (1 + i * 0.55)
        alpha = int(26 * (7 - i) / 6)
        layer = Image.new("RGBA", (int(rr * 2 + 4), int(rr * 2 + 4)), (0, 0, 0, 0))
        ImageDraw.Draw(layer).ellipse([2, 2, rr * 2, rr * 2],
                                       fill=color + (alpha,))
        draw._image.paste(layer, (int(cx - rr), int(cy - rr)), layer)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    draw.ellipse([cx - r * 0.45, cy - r * 0.45, cx + r * 0.45, cy + r * 0.45],
                 fill=(255, 255, 255))


def reticle(img, cx, cy, radius, sep_arcsec, seeing=2.0):
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([cx - radius, cy - radius, cx + radius, cy + radius],
              fill=(0, 0, 0, 150), outline=ROSE + (190,), width=3)
    for frac, a in ((0.72, 90), (0.45, 70), (0.22, 55)):
        r = radius * frac
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=ROSE + (a,), width=2)
    for ang in (0, 90, 180, 270):
        x1 = cx + math.cos(math.radians(ang)) * radius * 0.86
        y1 = cy + math.sin(math.radians(ang)) * radius * 0.86
        x2 = cx + math.cos(math.radians(ang)) * radius * 1.02
        y2 = cy + math.sin(math.radians(ang)) * radius * 1.02
        d.line([x1, y1, x2, y2], fill=ROSE + (160,), width=3)
    dist = min(radius * 1.55, (26 + 118 * math.log10(1 + sep_arcsec)) * radius / 190)
    ang = -0.49
    dx, dy = math.cos(ang) * dist / 2, math.sin(ang) * dist / 2
    ax, ay, bx, by = cx - dx, cy - dy, cx + dx, cy + dy
    steps = 24
    for i in range(0, steps, 2):
        t1, t2 = i / steps, (i + 1) / steps
        d.line([ax + (bx - ax) * t1, ay + (by - ay) * t1,
                ax + (bx - ax) * t2, ay + (by - ay) * t2],
               fill=ROSE + (130,), width=2)
    glow(d, ax, ay, radius * 0.075, ROSE)
    glow(d, bx, by, radius * 0.058, (253, 230, 138))
    return d


def card(d, box):
    d.rounded_rectangle(box, radius=24, fill=CARD, outline=LINE, width=2)


def make_print():
    img = Image.new("RGB", (1280, 800), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([-220, -320, 560, 260], fill=(248, 113, 113, 42))
    d.ellipse([900, -260, 1420, 220], fill=(251, 191, 36, 30))
    d.rounded_rectangle([48, 40, 116, 108], radius=18, fill=(90, 30, 38), outline=LINE, width=2)
    d.text((82, 58), "1473", font=font(19, True), fill=ROSE, anchor="ma")
    d.text((136, 42), "ARA 1473 · Double Star Splitter", font=font(36, True), fill=TXT)
    d.text((138, 88), "Will your telescope split this pair tonight?", font=font(19), fill=MUT)
    for i, lang in enumerate(("EN", "PT", "ES")):
        x = 1020 + i * 72
        d.rounded_rectangle([x, 48, x + 62, 92], radius=22,
                            fill=ROSE if i == 0 else CARD, outline=LINE, width=2)
        d.text((x + 31, 59), lang, font=font(18, True),
               fill=(42, 10, 13) if i == 0 else MUT, anchor="ma")

    card(d, [48, 140, 620, 752])
    d.text((80, 164), "TWIN-STAR RETICLE", font=font(16, True), fill=ROSE)
    reticle(img, 334, 420, 205, 4.6)
    d = ImageDraw.Draw(img, "RGBA")
    d.text((334, 640), "Star spacing mirrors the separation (log scale)",
           font=font(15), fill=MUT, anchor="ma")
    d.text((80, 672), "VERDICT", font=font(13, True), fill=MUT)
    d.text((80, 692), "Split · easy", font=font(40, True), fill=ROSE)
    d.text((540, 690), "95", font=font(38, True), fill=ROSE, anchor="ma")
    d.text((540, 734), "SPLIT SCORE", font=font(11, True), fill=MUT, anchor="ma")

    card(d, [652, 140, 1232, 752])
    d.text((684, 164), "TELESCOPE & PAIR", font=font(16, True), fill=ROSE)
    d.text((684, 200), "Aperture (mm): 127", font=font(17), fill=MUT)
    d.rounded_rectangle([684, 232, 1200, 244], radius=6, fill=(70, 34, 40))
    d.rounded_rectangle([684, 232, 684 + int(516 * (127 - 40) / 360), 244],
                        radius=6, fill=ROSE2)
    kx = 684 + int(516 * (127 - 40) / 360)
    d.ellipse([kx - 13, 225, kx + 13, 251], fill=ROSE)
    fields = [("Separation", '4.6"'), ("Seeing", '2.0"'),
              ("Primary mag", "4.2"), ("Companion mag", "4.8"),
              ("Focal length", "1000 mm"), ("Eyepiece", "10 mm")]
    for i, (label, value) in enumerate(fields):
        x = 684 + (i % 2) * 264
        y = 272 + (i // 2) * 78
        d.text((x, y), label, font=font(14), fill=MUT)
        d.rounded_rectangle([x, y + 22, x + 248, y + 64], radius=12,
                            fill=(10, 4, 5), outline=LINE, width=2)
        d.text((x + 14, y + 31), value, font=font(19, True), fill=TXT)
    d.text((684, 516), "RESOLUTION READOUT", font=font(16, True), fill=ROSE)
    nums = [("0.91\"", "Dawes limit"), ("1.09\"", "Rayleigh"),
            ("2.00\"", "Effective limit"), ("100x", "Magnification"),
            ("1.27 mm", "Exit pupil"), ("13.2", "Limiting mag")]
    for i, (value, label) in enumerate(nums):
        x = 684 + (i % 3) * 176
        y = 548 + (i // 3) * 92
        d.rounded_rectangle([x, y, x + 160, y + 78], radius=16,
                            fill=(24, 10, 13), outline=LINE, width=2)
        d.text((x + 14, y + 10), value, font=font(24, True), fill=TXT)
        d.text((x + 14, y + 46), label, font=font(13), fill=MUT)
    img.save(os.path.join(ASSETS, "print.png"))


def make_gif():
    frames = []
    steps = [(0.9, "Needle Pair 0.9\"", "Unresolved", (203, 213, 225)),
             (2.3, "Ember Duo 2.3\"", "Split · clean", ROSE),
             (4.6, "Rosa Pair 4.6\"", "Split · easy", ROSE),
             (14.0, "Alma Twins 14.0\"", "Split · easy", ROSE),
             (34.0, "Wide Meadow 34.0\"", "Split · easy", ROSE)]
    for sep, name, verdict, color in steps:
        for _ in range(3):
            img = Image.new("RGB", (720, 520), BG)
            d = ImageDraw.Draw(img, "RGBA")
            d.ellipse([-160, -220, 380, 180], fill=(248, 113, 113, 40))
            d.text((36, 28), "ARA 1473 · Double Star Splitter",
                   font=font(25, True), fill=TXT)
            d.text((36, 66), "127 mm · Dawes 0.91\" · Rayleigh 1.09\"",
                   font=font(17), fill=MUT)
            reticle(img, 360, 278, 165, sep)
            d = ImageDraw.Draw(img, "RGBA")
            d.text((360, 462), name, font=font(20, True), fill=TXT, anchor="ma")
            d.text((360, 488), verdict, font=font(19, True), fill=color, anchor="ma")
            frames.append(img)
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=420, loop=0)


if __name__ == "__main__":
    os.makedirs(ASSETS, exist_ok=True)
    make_print()
    make_gif()
    print("wrote assets/print.png and assets/demo.gif")
