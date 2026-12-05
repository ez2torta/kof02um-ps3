#!/usr/bin/env python3
"""Genera el icono y el wallpaper del release de PS3 (arte propio, sin assets
del juego). Salida: assets/ICON0.PNG, PIC0.PNG y PIC1.PNG."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

NAVY_TOP = (4, 7, 18)
NAVY_BOTTOM = (12, 22, 48)
ORANGE = (255, 122, 26)
RED = (214, 34, 52)
BLUE = (46, 145, 255)
WHITE = (238, 242, 248)
GRAY = (150, 162, 184)


def font(size, bold=True):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def gradient(w, h, top, bottom):
    strip = Image.new("RGB", (1, h))
    px = strip.load()
    for y in range(h):
        t = y / max(1, h - 1)
        px[0, y] = tuple(round(top[i] * (1 - t) + bottom[i] * t) for i in range(3))
    return strip.resize((w, h), Image.Resampling.BILINEAR)


def glow(size, center, radius, color, alpha):
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = center
    d.ellipse((x - radius, y - radius, x + radius, y + radius),
              fill=(*color, alpha))
    return layer.filter(ImageFilter.GaussianBlur(radius // 3))


def spaced(draw, xy, text, fnt, fill, spacing=0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + spacing


def base_canvas(w, h):
    img = gradient(w, h, NAVY_TOP, NAVY_BOTTOM).convert("RGBA")
    # Rejilla sutil.
    grid = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    step = max(40, w // 32)
    for x in range(0, w, step):
        gd.line((x, 0, x, h), fill=(70, 100, 150, 30), width=1)
    for y in range(0, h, step):
        gd.line((0, y, w, y), fill=(70, 100, 150, 30), width=1)
    img = Image.alpha_composite(img, grid)
    # Haces diagonales.
    beams = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(beams)
    bd.polygon([(w * 0.55, 0), (w * 0.78, 0), (w * 0.42, h), (w * 0.19, h)],
               fill=(*BLUE, 26))
    bd.polygon([(w * 0.82, 0), (w * 0.92, 0), (w * 0.60, h), (w * 0.50, h)],
               fill=(*RED, 22))
    img = Image.alpha_composite(img, beams)
    return img


def wallpaper():
    w, h = 1920, 1080
    img = base_canvas(w, h)
    img = Image.alpha_composite(img, glow((w, h), (1450, 520), 420, BLUE, 55))
    img = Image.alpha_composite(img, glow((w, h), (250, 980), 500, RED, 40))
    d = ImageDraw.Draw(img)
    # Barra de acento.
    d.rectangle((100, 250, 112, 900), fill=(*ORANGE, 255))
    # Titulo.
    spaced(d, (160, 250), "THE KING OF", font(62), WHITE, 3)
    spaced(d, (156, 330), "FIGHTERS", font(132), WHITE, 2)
    d.text((152, 500), "2002", font=font(300), fill=(*ORANGE, 255))
    spaced(d, (160, 830), "UNLIMITED MATCH", font(54), WHITE, 4)
    spaced(d, (160, 905), "PS3 PORT", font(42), BLUE, 6)
    # Marca de agua "02" a la derecha.
    d.text((1230, 170), "02", font=font(540), fill=(60, 96, 160, 78))
    d.line((1160, 860, 1760, 860), fill=(*ORANGE, 140), width=4)
    d.text((1160, 880), "HOMEBREW PORT", font=font(34), fill=GRAY)
    d.text((1160, 928), "REQUIRES ORIGINAL GAME DATA", font=font(26), fill=GRAY)
    d.text((160, 1010), "KOF 2002 UM  ·  PS3", font=font(28, bold=False), fill=GRAY)
    return img.convert("RGB")


def icon():
    # Dibujar a 2x y reducir para suavizar.
    w, h = 640, 352
    img = gradient(w, h, NAVY_TOP, NAVY_BOTTOM).convert("RGBA")
    beams = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(beams)
    bd.polygon([(w * 0.52, 0), (w * 0.78, 0), (w * 0.40, h), (w * 0.14, h)],
               fill=(*BLUE, 34))
    bd.polygon([(w * 0.80, 0), (w * 0.94, 0), (w * 0.62, h), (w * 0.48, h)],
               fill=(*RED, 30))
    img = Image.alpha_composite(img, beams)
    d = ImageDraw.Draw(img)
    d.rectangle((24, 24, 32, h - 24), fill=(*ORANGE, 255))
    d.text((54, 20), "KOF", font=font(118), fill=(*ORANGE, 255))
    d.text((54, 148), "2002", font=font(96), fill=WHITE)
    d.text((360, 148), "UM", font=font(96), fill=BLUE)
    d.text((56, 268), "PS3 PORT", font=font(36), fill=GRAY)
    return img.resize((320, 176), Image.Resampling.LANCZOS).convert("RGB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    icon().save(OUT / "ICON0.PNG", optimize=True)
    icon().save(OUT / "PIC0.PNG", optimize=True)
    wallpaper().save(OUT / "PIC1.PNG", optimize=True)
    print("icono:", (OUT / "ICON0.PNG").stat().st_size, "bytes")
    print("wallpaper:", (OUT / "PIC1.PNG").stat().st_size, "bytes")


if __name__ == "__main__":
    main()
