from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"
FONT_PATH = ROOT / "FUSION-PIXEL-10PX-MONOSPACED-JA.TTF"

SCALE = 4
W = 92
H = 30

OUTLINE = (66, 43, 27, 255)
OUTLINE_DARK = (45, 28, 16, 255)
WOOD = (144, 102, 58, 255)
WOOD_DARK = (109, 73, 38, 255)
WOOD_LIGHT = (186, 143, 90, 255)
PANEL = (232, 214, 170, 255)
PANEL_SHADE = (202, 182, 137, 255)
TEXT = (62, 88, 96, 255)
TEXT_DARK = (35, 55, 63, 255)
MOSS = (98, 142, 89, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def draw():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Pure plaque body: no legs, no hanging supports, just the sign itself.
    rect(d, 0, 2, 92, 26, OUTLINE_DARK)
    rect(d, 1, 3, 90, 24, OUTLINE)
    rect(d, 3, 5, 86, 20, WOOD)
    rect(d, 5, 7, 82, 16, PANEL)

    # Top and bottom bevel to enhance depth.
    rect(d, 3, 5, 86, 3, WOOD_LIGHT)
    rect(d, 3, 22, 86, 3, WOOD_DARK)
    rect(d, 5, 7, 82, 2, (244, 234, 196, 255))
    rect(d, 5, 21, 82, 2, PANEL_SHADE)

    # Right-side depth for a simple 3D plaque.
    rect(d, 87, 7, 4, 16, WOOD_DARK)
    rect(d, 86, 8, 1, 14, WOOD_LIGHT)

    # Decorative bolts / moss.
    for x, y in ((8, 11), (80, 11), (8, 17), (80, 17)):
        rect(d, x, y, 2, 2, OUTLINE)
        rect(d, x, y, 1, 1, WOOD_LIGHT)
    rect(d, 5, 4, 10, 2, MOSS)
    rect(d, 75, 4, 8, 2, MOSS)

    # Text.
    font = ImageFont.truetype(str(FONT_PATH), 10)
    label = "古鲁鲁鱼塘"
    bbox = d.textbbox((0, 0), label, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    tx = (W - text_w) // 2
    ty = 14 - text_h // 2
    d.text((tx + 1, ty + 1), label, font=font, fill=TEXT_DARK)
    d.text((tx, ty), label, font=font, fill=TEXT)

    out = img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "sign-gululu-pond.png"
    out.save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw()
