from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "badges"
FONT_PATH = ROOT / "FUSION-PIXEL-10PX-MONOSPACED-JA.TTF"

SCALE = 4
W = 136
H = 80

OUTLINE = (66, 43, 27, 255)
OUTLINE_DARK = (45, 28, 16, 255)
CARD = (245, 235, 204, 255)
CARD_SHADE = (221, 207, 170, 255)
WOOD = (144, 102, 58, 255)
WOOD_LIGHT = (186, 143, 90, 255)
WOOD_DARK = (109, 73, 38, 255)
TEXT = (47, 68, 74, 255)
TEXT_SOFT = (88, 109, 113, 255)
WATER = (110, 191, 211, 255)
WATER_DARK = (71, 135, 151, 255)
GREEN = (95, 145, 86, 255)
GREEN_DARK = (67, 105, 61, 255)

PEOPLE = [
    (
        "badge-coo-guo-xingjian.png",
        "COO",
        "Chief Optimistic Officer",
        "郭行健",
        (234, 154, 108, 255),
        (184, 102, 65, 255),
    ),
    (
        "badge-cto-xu-menghao.png",
        "CTO",
        "Chief Think-too-much Officer",
        "徐勐豪",
        (115, 158, 219, 255),
        (74, 106, 169, 255),
    ),
    (
        "badge-cmo-wen-yiting.png",
        "CMO",
        "Chief McDonald's Officer",
        "文祎婷",
        (240, 201, 95, 255),
        (188, 141, 48, 255),
    ),
]


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def draw_fish(draw: ImageDraw.ImageDraw, x: int, y: int, body, body_dark):
    pixels = {
        (0, 1), (1, 0), (1, 1), (1, 2), (2, 0), (2, 1), (2, 2), (3, 1),
        (4, 0), (4, 1), (4, 2), (5, 1), (6, 0), (6, 2)
    }
    for px, py in pixels:
        draw.point((x + px, y + py), fill=body)
    for px, py in ((0, 1), (1, 2), (4, 2), (6, 2)):
        draw.point((x + px, y + py), fill=body_dark)
    draw.point((x + 2, y + 1), fill=(255, 248, 236, 255))


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int):
    words = text.split(" ")
    lines = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        bbox = draw.textbbox((0, 0), trial, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def make_badge(filename: str, title: str, subtitle: str, name: str, accent, accent_dark):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    font_label = ImageFont.truetype(str(FONT_PATH), 9)
    font_sub = ImageFont.truetype(str(FONT_PATH), 6)
    font_name = ImageFont.truetype(str(FONT_PATH), 13)
    font_tag = ImageFont.truetype(str(FONT_PATH), 7)

    # Main card.
    rect(d, 2, 2, 130, 74, OUTLINE_DARK)
    rect(d, 3, 3, 128, 72, OUTLINE)
    rect(d, 5, 5, 124, 68, CARD)
    rect(d, 5, 5, 124, 4, WOOD_LIGHT)
    rect(d, 5, 69, 124, 4, CARD_SHADE)
    rect(d, 125, 9, 6, 60, WOOD_DARK)
    rect(d, 124, 10, 1, 58, WOOD_LIGHT)

    # Header strip.
    rect(d, 10, 11, 108, 14, OUTLINE)
    rect(d, 11, 12, 106, 12, accent)
    rect(d, 11, 12, 106, 2, tuple(min(255, c + 25) for c in accent[:3]) + (255,))
    rect(d, 11, 22, 106, 2, accent_dark)

    # Left decorative panel.
    rect(d, 10, 31, 22, 26, OUTLINE)
    rect(d, 11, 32, 20, 24, WATER)
    rect(d, 11, 48, 20, 8, WATER_DARK)
    rect(d, 15, 34, 2, 20, GREEN_DARK)
    rect(d, 24, 38, 2, 16, GREEN)
    draw_fish(d, 16, 40, accent, accent_dark)

    # Title / subtitle / name blocks.
    d.text((16, 15), title, font=font_label, fill=(255, 249, 237, 255))
    subtitle_lines = wrap_text(d, subtitle, font_sub, 76)
    sub_y = 34
    for line in subtitle_lines[:2]:
        d.text((40, sub_y), line, font=font_sub, fill=TEXT_SOFT)
        sub_y += 8
    d.text((40, 53), name, font=font_name, fill=TEXT)

    # Pond identity tag.
    rect(d, 40, 67, 50, 6, OUTLINE)
    rect(d, 41, 68, 48, 4, (232, 225, 199, 255))
    d.text((45, 68), "古鲁鲁鱼塘", font=font_tag, fill=TEXT_SOFT)

    # Tiny corner bolts.
    for x, y in ((8, 8), (120, 8), (8, 66), (120, 66)):
        rect(d, x, y, 2, 2, OUTLINE)
        d.point((x, y), fill=WOOD_LIGHT)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / filename
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def main():
    outputs = [make_badge(*person) for person in PEOPLE]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
