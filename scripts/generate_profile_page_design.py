from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "profile"
FONT_PATH = ROOT / "FUSION-PIXEL-10PX-MONOSPACED-JA.TTF"
ROD_PATH = ROOT / "ui-assets" / "tools" / "tool-fishing-rod.png"

BASE_W = 402
BASE_H = 875
SCALE = 4

SKY = (199, 239, 255, 255)
WATER = (88, 205, 242, 255)
WATER_LIGHT = (147, 221, 247, 255)
WATER_SOFT = (193, 236, 248, 255)
INK = (20, 37, 48, 255)
OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (104, 74, 49, 255)
CARD = (248, 250, 242, 244)
CARD_SOFT = (228, 242, 247, 238)
CARD_WARM = (250, 243, 218, 244)
SHADOW = (84, 123, 137, 160)
YELLOW = (247, 214, 108, 255)
YELLOW_DARK = (182, 137, 58, 255)
GREEN = (91, 176, 118, 255)
GREEN_DARK = (57, 121, 78, 255)
ACCENT = (87, 201, 223, 255)
ACCENT_DARK = (47, 147, 170, 255)
SALMON = (223, 120, 102, 255)
SALMON_DARK = (156, 76, 62, 255)
WHITE = (255, 249, 235, 255)
GRAY = (123, 143, 148, 255)
TRACK = (116, 129, 136, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pixel_card(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill, border=OUTLINE, shadow=True):
    if shadow:
        rect(draw, x + 4, y + 4, w, h, SHADOW)
    rect(draw, x, y, w, h, border)
    rect(draw, x + 2, y + 2, w - 4, h - 4, fill)
    rect(draw, x + 4, y + 4, w - 8, 2, WHITE)
    rect(draw, x + 4, y + h - 8, w - 8, 2, OUTLINE_SOFT)


def text(draw: ImageDraw.ImageDraw, x: int, y: int, value: str, font, fill=INK):
    draw.text((x, y), value, font=font, fill=fill)


def add_water_band(draw: ImageDraw.ImageDraw, y: int, color_a, color_b):
    size = 22
    for row in range(3):
        for col in range((BASE_W // size) + 2):
            block_x = col * size - (row % 2) * (size // 2)
            block_y = y + row * size
            rect(draw, block_x, block_y, size, size, color_a if (col + row) % 2 == 0 else color_b)


def draw_avatar(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, x + 6, y + 4, 44, 44, OUTLINE)
    rect(draw, x + 8, y + 6, 40, 40, WHITE)
    rect(draw, x + 15, y + 12, 26, 24, OUTLINE)
    rect(draw, x + 17, y + 14, 22, 20, (255, 228, 189, 255))
    rect(draw, x + 17, y + 14, 22, 6, GREEN_DARK)
    rect(draw, x + 19, y + 16, 18, 2, GREEN)
    rect(draw, x + 21, y + 22, 3, 3, INK)
    rect(draw, x + 32, y + 22, 3, 3, INK)
    rect(draw, x + 24, y + 29, 10, 2, SALMON_DARK)
    rect(draw, x + 18, y + 37, 20, 9, OUTLINE)
    rect(draw, x + 20, y + 39, 16, 7, ACCENT)
    rect(draw, x + 20, y + 44, 16, 2, ACCENT_DARK)


def stat_box(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, label: str, value: str, font_small, font_value):
    rect(draw, x, y, w, h, OUTLINE_SOFT)
    rect(draw, x + 2, y + 2, w - 4, h - 4, CARD_SOFT)
    text(draw, x + 8, y + 7, label, font_small, GRAY)
    text(draw, x + 8, y + 29, value, font_value, INK)


def draw_skill_item(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, title: str, buff: str, font_small, font_value):
    rect(draw, x, y, w, 38, OUTLINE_SOFT)
    rect(draw, x + 2, y + 2, w - 4, 34, CARD_WARM)
    rect(draw, x + 6, y + 7, 10, 10, YELLOW_DARK)
    rect(draw, x + 8, y + 9, 6, 6, YELLOW)
    text(draw, x + 22, y + 6, title, font_value, INK)
    text(draw, x + 22, y + 20, buff, font_small, SALMON_DARK)


def draw_item_card(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, title: str, meta: str, icon_color, font_small, font_value):
    rect(draw, x, y, w, 46, OUTLINE_SOFT)
    rect(draw, x + 2, y + 2, w - 4, 42, CARD)
    rect(draw, x + 8, y + 9, 16, 16, OUTLINE)
    rect(draw, x + 10, y + 11, 12, 12, icon_color)
    text(draw, x + 32, y + 8, title, font_value, INK)
    text(draw, x + 32, y + 24, meta, font_small, GRAY)


def generate_profile_page():
    image = Image.new("RGBA", (BASE_W, BASE_H), SKY)
    draw = ImageDraw.Draw(image)

    font_small = ImageFont.truetype(str(FONT_PATH), 10)
    font_body = ImageFont.truetype(str(FONT_PATH), 12)
    font_title = ImageFont.truetype(str(FONT_PATH), 18)
    font_big = ImageFont.truetype(str(FONT_PATH), 16)

    rect(draw, 0, 0, BASE_W, BASE_H, SKY)
    add_water_band(draw, 144, WATER_LIGHT, WATER_SOFT)
    rect(draw, 0, 196, BASE_W, 450, WATER_LIGHT)
    add_water_band(draw, 654, WATER, WATER_LIGHT)
    rect(draw, 0, 716, BASE_W, BASE_H - 716, WATER)

    pixel_card(draw, 16, 18, BASE_W - 32, BASE_H - 36, (238, 249, 252, 228), border=ACCENT_DARK)

    text(draw, 30, 34, "Fisherman / Profile Deck", font_small, ACCENT_DARK)
    text(draw, 30, 52, "个人主页", font_title, INK)

    pixel_card(draw, 30, 88, 342, 92, CARD)
    draw_avatar(draw, 44, 106)
    rect(draw, 120, 107, 52, 18, OUTLINE)
    rect(draw, 122, 109, 48, 14, YELLOW)
    text(draw, 129, 113, "在线钓手", font_small, INK)
    text(draw, 120, 133, "渔夫阿海", font_big, INK)
    text(draw, 120, 156, "海风收藏家 / 今日状态稳定", font_small, GRAY)

    pixel_card(draw, 30, 196, 342, 146, CARD_SOFT)
    text(draw, 44, 210, "钓鱼数据", font_big, INK)
    text(draw, 302, 214, "累计记录", font_small, GRAY)
    stat_box(draw, 46, 238, 144, 42, "总计钓到的鱼", "284 条", font_small, font_big)
    stat_box(draw, 212, 238, 144, 42, "图鉴收集", "71 / 128", font_small, font_big)
    stat_box(draw, 46, 292, 144, 42, "当前金币", "2610", font_small, font_big)
    stat_box(draw, 212, 292, 144, 42, "玩家等级", "Lv. 12", font_small, font_big)

    pixel_card(draw, 30, 358, 342, 154, CARD)
    text(draw, 44, 372, "鱼竿等级", font_big, INK)
    text(draw, 310, 376, "潮汐一型", font_small, GRAY)

    rod = Image.open(ROD_PATH).convert("RGBA")
    rod = rod.resize((190, 84), Image.Resampling.NEAREST)
    image.alpha_composite(rod, (106, 392))

    rect(draw, 44, 460, 314, 18, OUTLINE)
    rect(draw, 46, 462, 310, 14, TRACK)
    rect(draw, 46, 462, 196, 14, ACCENT)
    rect(draw, 46, 462, 118, 14, YELLOW)
    text(draw, 44, 484, "Lv.1", font_small, INK)
    text(draw, 191, 484, "Lv.3", font_small, INK)
    text(draw, 336, 484, "Lv.5", font_small, INK)

    pixel_card(draw, 30, 528, 342, 148, CARD_SOFT)
    text(draw, 44, 542, "个人能力", font_big, INK)
    text(draw, 312, 546, "当前已获得", font_small, GRAY)
    draw_skill_item(draw, 46, 570, 310, "初级菠菜罐头", "抛竿力度 +3%", font_small, font_body)
    draw_skill_item(draw, 46, 614, 310, "老旧防滑手套", "收线稳定 +4%", font_small, font_body)
    draw_skill_item(draw, 46, 658, 310, "海潮观察笔记", "稀有鱼出现率 +2%", font_small, font_body)

    pixel_card(draw, 30, 692, 342, 148, CARD)
    text(draw, 44, 706, "个人道具", font_big, INK)
    text(draw, 314, 710, "背包常驻", font_small, GRAY)
    draw_item_card(draw, 46, 734, 144, "像素浮漂", "入水提示更明显", ACCENT, font_small, font_body)
    draw_item_card(draw, 212, 734, 144, "备用鱼线盒", "耐久储备 +1", GREEN, font_small, font_body)
    draw_item_card(draw, 46, 786, 144, "夜光鱼饵", "夜钓命中更稳", YELLOW, font_small, font_body)
    draw_item_card(draw, 212, 786, 144, "午餐保温罐", "体力恢复道具", SALMON, font_small, font_body)

    final = image.resize((BASE_W * SCALE, BASE_H * SCALE), Image.Resampling.NEAREST)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "profile-page-design.png"
    final.save(out_path)
    return out_path


if __name__ == "__main__":
    print(generate_profile_page())
