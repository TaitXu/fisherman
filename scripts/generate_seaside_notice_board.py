from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 112
H = 74

OUTLINE = (66, 43, 27, 255)
OUTLINE_DARK = (45, 28, 16, 255)
WOOD = (144, 102, 58, 255)
WOOD_DARK = (109, 73, 38, 255)
WOOD_LIGHT = (186, 143, 90, 255)
PANEL = (237, 226, 196, 255)
PANEL_LIGHT = (247, 240, 220, 255)
PANEL_SHADE = (204, 189, 156, 255)
ROPE = (223, 200, 148, 255)
SEA = (122, 195, 216, 255)
SEA_DARK = (75, 141, 160, 255)
SHELL = (237, 163, 148, 255)
SHELL_DARK = (184, 111, 101, 255)
STAR = (244, 208, 108, 255)
STAR_DARK = (194, 148, 62, 255)
MOSS = (101, 148, 90, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def draw_shell(draw: ImageDraw.ImageDraw, x: int, y: int):
    pts = {
        (0, 1), (1, 0), (1, 1), (1, 2), (2, 0), (2, 1), (2, 2), (3, 1)
    }
    for px, py in pts:
        draw.point((x + px, y + py), fill=SHELL)
    for px, py in ((0, 1), (1, 2), (2, 2), (3, 1)):
        draw.point((x + px, y + py), fill=SHELL_DARK)


def draw_star(draw: ImageDraw.ImageDraw, x: int, y: int):
    pts = {
        (1, 0), (0, 1), (1, 1), (2, 1), (1, 2)
    }
    for px, py in pts:
        draw.point((x + px, y + py), fill=STAR)
    draw.point((x + 1, y + 2), fill=STAR_DARK)


def draw_board():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Outer wooden frame.
    rect(d, 6, 4, 96, 60, OUTLINE_DARK)
    rect(d, 7, 5, 94, 58, OUTLINE)
    rect(d, 10, 8, 88, 52, WOOD)
    rect(d, 13, 11, 82, 46, PANEL)

    # Depth and bevel.
    rect(d, 10, 8, 88, 4, WOOD_LIGHT)
    rect(d, 10, 56, 88, 4, WOOD_DARK)
    rect(d, 13, 11, 82, 3, PANEL_LIGHT)
    rect(d, 13, 54, 82, 3, PANEL_SHADE)
    rect(d, 95, 11, 6, 46, WOOD_DARK)
    rect(d, 94, 12, 1, 44, WOOD_LIGHT)

    # Empty notice area remains clear for future text.
    rect(d, 19, 18, 70, 32, PANEL_LIGHT)

    # Rope corners for seaside feel.
    for x, y in ((16, 14), (86, 14), (16, 50), (86, 50)):
        rect(d, x, y, 4, 2, ROPE)
        rect(d, x + 1, y + 1, 2, 1, OUTLINE_SOFT if False else ROPE)

    # Bolts.
    for x, y in ((16, 16), (88, 16), (16, 48), (88, 48)):
        rect(d, x, y, 2, 2, OUTLINE)
        rect(d, x, y, 1, 1, WOOD_LIGHT)

    # Seaside decorations on frame edges only.
    rect(d, 12, 7, 10, 2, MOSS)
    rect(d, 78, 7, 9, 2, MOSS)
    rect(d, 14, 56, 12, 2, SEA)
    rect(d, 78, 56, 11, 2, SEA_DARK)
    draw_shell(d, 24, 56)
    draw_shell(d, 73, 56)
    draw_star(d, 30, 57)
    draw_star(d, 66, 57)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "board-seaside-notice-blank.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw_board()
