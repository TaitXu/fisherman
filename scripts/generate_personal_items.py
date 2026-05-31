from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "items"

SCALE = 4
CANVAS = 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
WATER = (87, 201, 223, 255)
WATER_DARK = (47, 147, 170, 255)
WATER_LIGHT = (188, 239, 247, 255)
YELLOW = (248, 214, 105, 255)
YELLOW_DARK = (182, 126, 40, 255)
GREEN = (92, 178, 121, 255)
GREEN_DARK = (57, 121, 78, 255)
SALMON = (226, 134, 114, 255)
SALMON_DARK = (152, 74, 62, 255)
METAL = (219, 229, 227, 255)
METAL_DARK = (126, 143, 148, 255)
PAPER = (255, 248, 228, 255)
PAPER_SHADE = (226, 213, 181, 255)
BROWN = (188, 136, 76, 255)
BROWN_DARK = (141, 95, 48, 255)
WHITE = (255, 255, 255, 255)
INK = (20, 37, 48, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def new_canvas():
    return Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))


def save_item(img: Image.Image, name: str):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / name
    img.resize((CANVAS * SCALE, CANVAS * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def draw_bobber():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 12, 5, 3, 4, OUTLINE)
    rect(d, 13, 6, 1, 2, METAL)
    rect(d, 9, 9, 9, 11, OUTLINE)
    rect(d, 10, 10, 7, 4, SALMON)
    rect(d, 10, 14, 7, 5, WATER)
    rect(d, 10, 13, 7, 1, WHITE)
    rect(d, 12, 20, 3, 3, OUTLINE)
    pix(img, 13, 22, METAL)
    return save_item(img, "item-bobber.png")


def draw_line_box():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 7, 8, 18, 16, OUTLINE)
    rect(d, 9, 10, 14, 12, WATER_DARK)
    rect(d, 10, 11, 12, 10, WATER)
    rect(d, 12, 13, 8, 6, WATER_LIGHT)
    rect(d, 11, 6, 10, 4, OUTLINE)
    rect(d, 12, 7, 8, 2, METAL)
    pix(img, 22, 14, WHITE)
    pix(img, 23, 15, WHITE)
    pix(img, 24, 16, WHITE)
    return save_item(img, "item-line-box.png")


def draw_glow_bait():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 6, 13, 18, 7, OUTLINE)
    rect(d, 8, 14, 14, 5, YELLOW)
    rect(d, 10, 15, 10, 3, WATER_LIGHT)
    rect(d, 24, 15, 2, 3, OUTLINE)
    pix(img, 26, 16, METAL)
    pix(img, 27, 17, OUTLINE)
    for x, y in ((9, 10), (13, 8), (18, 9), (21, 11)):
        pix(img, x, y, YELLOW)
        pix(img, x + 1, y + 1, WATER_LIGHT)
    return save_item(img, "item-glow-bait.png")


def draw_thermos():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 10, 6, 12, 20, OUTLINE)
    rect(d, 11, 8, 10, 16, SALMON)
    rect(d, 11, 20, 10, 4, SALMON_DARK)
    rect(d, 12, 10, 8, 3, WHITE)
    rect(d, 12, 5, 8, 4, OUTLINE)
    rect(d, 13, 6, 6, 2, METAL_DARK)
    return save_item(img, "item-thermos.png")


def draw_gloves():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 6, 12, 9, 11, OUTLINE)
    rect(d, 7, 13, 7, 9, GREEN_DARK)
    rect(d, 9, 9, 2, 4, OUTLINE)
    rect(d, 12, 9, 2, 4, OUTLINE)
    rect(d, 18, 12, 9, 11, OUTLINE)
    rect(d, 19, 13, 7, 9, GREEN)
    rect(d, 21, 9, 2, 4, OUTLINE)
    rect(d, 24, 9, 2, 4, OUTLINE)
    return save_item(img, "item-grip-gloves.png")


def draw_tide_notes():
    img = new_canvas()
    d = ImageDraw.Draw(img)
    rect(d, 8, 7, 16, 19, OUTLINE)
    rect(d, 10, 9, 12, 15, PAPER)
    rect(d, 10, 22, 12, 2, PAPER_SHADE)
    rect(d, 11, 6, 10, 4, GREEN_DARK)
    rect(d, 12, 7, 8, 2, GREEN)
    rect(d, 12, 12, 8, 1, WATER_DARK)
    rect(d, 12, 15, 6, 1, WATER_DARK)
    rect(d, 12, 18, 7, 1, WATER_DARK)
    pix(img, 19, 16, SALMON)
    pix(img, 20, 17, SALMON)
    return save_item(img, "item-tide-notes.png")


def main():
    outputs = [
      draw_bobber(),
      draw_line_box(),
      draw_glow_bait(),
      draw_thermos(),
      draw_gloves(),
      draw_tide_notes(),
    ]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
