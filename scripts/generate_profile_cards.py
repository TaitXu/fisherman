from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "profile" / "cards"
FONT_PATH = ROOT / "FUSION-PIXEL-10PX-MONOSPACED-JA.TTF"
ROD_PATH = ROOT / "ui-assets" / "tools" / "tool-fishing-rod.png"
FISH_PATH = ROOT / "fish data" / "fish_images" / "45度" / "Perch.png"

SCALE = 4

SKY = (212, 245, 255, 255)
CREAM = (255, 249, 236, 255)
CARD = (244, 250, 251, 255)
CARD_SOFT = (230, 243, 248, 255)
CARD_WARM = (251, 244, 220, 255)
WATER = (89, 204, 232, 255)
WATER_LIGHT = (147, 225, 243, 255)
YELLOW = (248, 214, 105, 255)
YELLOW_DARK = (186, 139, 58, 255)
GREEN = (92, 178, 121, 255)
GREEN_DARK = (57, 121, 78, 255)
SALMON = (226, 134, 114, 255)
SALMON_DARK = (152, 74, 62, 255)
INK = (20, 37, 48, 255)
OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
GRAY = (126, 147, 156, 255)
TRACK = (118, 132, 138, 255)
SHADOW = (80, 116, 129, 138)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def text(draw: ImageDraw.ImageDraw, x: int, y: int, value: str, font, fill=INK):
    draw.text((x, y), value, font=font, fill=fill)


def card_base(width: int, height: int, fill):
    image = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    rect(draw, 4, 4, width - 4, height - 4, SHADOW)
    rect(draw, 0, 0, width - 4, height - 4, OUTLINE)
    rect(draw, 2, 2, width - 8, height - 8, fill)
    rect(draw, 6, 6, width - 16, 2, CREAM)
    rect(draw, 6, height - 12, width - 16, 2, OUTLINE_SOFT)
    return image, draw


def draw_avatar(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, x + 6, y + 4, 44, 44, OUTLINE)
    rect(draw, x + 8, y + 6, 40, 40, CREAM)
    rect(draw, x + 15, y + 12, 26, 24, OUTLINE)
    rect(draw, x + 17, y + 14, 22, 20, (255, 228, 189, 255))
    rect(draw, x + 17, y + 14, 22, 6, GREEN_DARK)
    rect(draw, x + 19, y + 16, 18, 2, GREEN)
    rect(draw, x + 21, y + 22, 3, 3, INK)
    rect(draw, x + 32, y + 22, 3, 3, INK)
    rect(draw, x + 25, y + 29, 8, 2, SALMON_DARK)
    rect(draw, x + 18, y + 37, 20, 9, OUTLINE)
    rect(draw, x + 20, y + 39, 16, 7, WATER)


def draw_badge(draw: ImageDraw.ImageDraw, x: int, y: int, label: str, font):
    width = max(44, len(label) * 10 + 10)
    rect(draw, x, y, width, 18, OUTLINE)
    rect(draw, x + 2, y + 2, width - 4, 14, YELLOW)
    text(draw, x + 6, y + 4, label, font, INK)


def draw_stat_box(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, label: str, value: str, font_small, font_value):
    rect(draw, x, y, w, h, OUTLINE_SOFT)
    rect(draw, x + 2, y + 2, w - 4, h - 4, CARD_SOFT)
    text(draw, x + 7, y + 7, label, font_small, GRAY)
    text(draw, x + 7, y + 29, value, font_value, INK)


def draw_fish_stamp(card: Image.Image, x: int, y: int, size: tuple[int, int]):
    fish = Image.open(FISH_PATH).convert("RGBA").resize(size, Image.Resampling.NEAREST)
    card.alpha_composite(fish, (x, y))


def draw_rod_stamp(card: Image.Image, x: int, y: int, size: tuple[int, int]):
    rod = Image.open(ROD_PATH).convert("RGBA").resize(size, Image.Resampling.NEAREST)
    card.alpha_composite(rod, (x, y))


def save_scaled(image: Image.Image, name: str):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / name
    image.resize((image.width * SCALE, image.height * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def hero_card(font_small, font_body, font_title):
    card, draw = card_base(344, 100, CARD)
    draw_avatar(draw, 18, 20)
    draw_badge(draw, 104, 22, "在线钓手", font_small)
    text(draw, 104, 46, "渔夫阿海", font_title, INK)
    text(draw, 104, 72, "海风收藏家 / 今日状态稳定", font_small, GRAY)
    for px, py in ((286, 20), (298, 28), (310, 36)):
        rect(draw, px, py, 10, 10, OUTLINE)
        rect(draw, px + 2, py + 2, 6, 6, WATER_LIGHT)
    return save_scaled(card, "profile-card-hero.png")


def stats_card(font_small, font_body, font_title):
    card, draw = card_base(344, 138, CARD_SOFT)
    text(draw, 14, 14, "钓鱼数据", font_title, INK)
    text(draw, 270, 18, "累计记录", font_small, GRAY)
    draw_stat_box(draw, 16, 42, 148, 40, "总计钓到的鱼", "284 条", font_small, font_body)
    draw_stat_box(draw, 180, 42, 148, 40, "图鉴收集", "71 / 128", font_small, font_body)
    draw_stat_box(draw, 16, 90, 148, 34, "当前金币", "2610", font_small, font_body)
    draw_stat_box(draw, 180, 90, 148, 34, "玩家等级", "Lv. 12", font_small, font_body)
    draw_fish_stamp(card, 278, 88, (44, 44))
    return save_scaled(card, "profile-card-stats.png")


def rod_card(font_small, font_body, font_title):
    card, draw = card_base(344, 154, CARD_WARM)
    text(draw, 14, 14, "鱼竿等级", font_title, INK)
    text(draw, 274, 18, "潮汐一型", font_small, GRAY)
    draw_rod_stamp(card, 86, 44, (172, 76))
    rect(draw, 18, 116, 308, 18, OUTLINE)
    rect(draw, 20, 118, 304, 14, TRACK)
    rect(draw, 20, 118, 112, 14, YELLOW)
    rect(draw, 132, 118, 84, 14, WATER)
    text(draw, 18, 138, "Lv.1", font_small, INK)
    text(draw, 147, 138, "Lv.3", font_small, INK)
    text(draw, 286, 138, "Lv.5", font_small, INK)
    return save_scaled(card, "profile-card-rod-level.png")


def skill_card(font_small, font_body):
    card, draw = card_base(344, 46, CARD_WARM)
    rect(draw, 14, 13, 12, 12, OUTLINE)
    rect(draw, 17, 16, 6, 6, YELLOW)
    text(draw, 34, 10, "初级菠菜罐头", font_body, INK)
    text(draw, 34, 25, "抛竿力度 +3%", font_small, SALMON_DARK)
    rect(draw, 276, 10, 42, 22, OUTLINE)
    rect(draw, 278, 12, 38, 18, GREEN)
    text(draw, 286, 17, "已装备", font_small, CREAM)
    return save_scaled(card, "profile-card-skill.png")


def item_card(font_small, font_body):
    card, draw = card_base(166, 50, CARD)
    rect(draw, 14, 12, 18, 18, OUTLINE)
    rect(draw, 17, 15, 12, 12, WATER)
    text(draw, 42, 11, "像素浮漂", font_body, INK)
    text(draw, 42, 28, "入水提示更明显", font_small, GRAY)
    return save_scaled(card, "profile-card-item.png")


def preview_sheet(font_small, font_body, font_title):
    sheet = Image.new("RGBA", (402, 724), SKY)
    draw = ImageDraw.Draw(sheet)
    for band_y in (132, 568):
        for row in range(3):
            for col in range((402 // 22) + 2):
                x = col * 22 - (row % 2) * 11
                y = band_y + row * 22
                rect(draw, x, y, 22, 22, WATER_LIGHT if (col + row) % 2 == 0 else CARD_SOFT)

    hero = Image.open(hero_card(font_small, font_body, font_title)).convert("RGBA").resize((344, 100), Image.Resampling.NEAREST)
    stats = Image.open(stats_card(font_small, font_body, font_title)).convert("RGBA").resize((344, 138), Image.Resampling.NEAREST)
    rod = Image.open(rod_card(font_small, font_body, font_title)).convert("RGBA").resize((344, 154), Image.Resampling.NEAREST)
    skill = Image.open(skill_card(font_small, font_body)).convert("RGBA").resize((344, 46), Image.Resampling.NEAREST)
    item = Image.open(item_card(font_small, font_body)).convert("RGBA").resize((166, 50), Image.Resampling.NEAREST)

    sheet.alpha_composite(hero, (29, 20))
    sheet.alpha_composite(stats, (29, 136))
    sheet.alpha_composite(rod, (29, 290))
    sheet.alpha_composite(skill, (29, 460))
    sheet.alpha_composite(skill, (29, 516))
    sheet.alpha_composite(item, (29, 586))
    sheet.alpha_composite(item, (207, 586))
    sheet.alpha_composite(item, (29, 646))
    sheet.alpha_composite(item, (207, 646))

    return save_scaled(sheet, "profile-cards-preview.png")


def main():
    font_small = ImageFont.truetype(str(FONT_PATH), 10)
    font_body = ImageFont.truetype(str(FONT_PATH), 12)
    font_title = ImageFont.truetype(str(FONT_PATH), 18)

    outputs = [
        hero_card(font_small, font_body, font_title),
        stats_card(font_small, font_body, font_title),
        rod_card(font_small, font_body, font_title),
        skill_card(font_small, font_body),
        item_card(font_small, font_body),
        preview_sheet(font_small, font_body, font_title),
    ]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
