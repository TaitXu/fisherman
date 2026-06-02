from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 92
H = 30

OUTLINE = (66, 43, 27, 255)
OUTLINE_DARK = (45, 28, 16, 255)
WOOD = (144, 102, 58, 255)
WOOD_DARK = (109, 73, 38, 255)
WOOD_LIGHT = (186, 143, 90, 255)
PANEL = (232, 214, 170, 255)
PANEL_HILITE = (244, 234, 196, 255)
PANEL_SHADE = (202, 182, 137, 255)
MOSS = (98, 142, 89, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def draw_board():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Main plaque body.
    rect(d, 0, 2, 92, 26, OUTLINE_DARK)
    rect(d, 1, 3, 90, 24, OUTLINE)
    rect(d, 3, 5, 86, 20, WOOD)
    rect(d, 5, 7, 82, 16, PANEL)

    # Top / bottom bevel for depth.
    rect(d, 3, 5, 86, 3, WOOD_LIGHT)
    rect(d, 3, 22, 86, 3, WOOD_DARK)
    rect(d, 5, 7, 82, 2, PANEL_HILITE)
    rect(d, 5, 21, 82, 2, PANEL_SHADE)

    # Right-side thickness.
    rect(d, 87, 7, 4, 16, WOOD_DARK)
    rect(d, 86, 8, 1, 14, WOOD_LIGHT)

    # Corner bolts and tiny moss accents.
    for x, y in ((8, 11), (80, 11), (8, 17), (80, 17)):
        rect(d, x, y, 2, 2, OUTLINE)
        rect(d, x, y, 1, 1, WOOD_LIGHT)
    rect(d, 5, 4, 10, 2, MOSS)
    rect(d, 75, 4, 8, 2, MOSS)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "sign-blank-wood-board.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw_board()
