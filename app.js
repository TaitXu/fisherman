const FISH_DATABASE = [
  {
    name_zh: "河豚",
    name_en: "Pufferfish",
    description_zh: "它受到威胁时会膨胀。",
    rarity_zh: "80 漂浮型",
    price: 200,
  },
  {
    name_zh: "鳀鱼",
    name_en: "Anchovy",
    description_zh: "一种海里的小银鱼。",
    rarity_zh: "30 猛冲型",
    price: 30,
  },
  {
    name_zh: "金枪鱼",
    name_en: "Tuna",
    description_zh: "一种住在海里的大型鱼。",
    rarity_zh: "70 平滑型",
    price: 100,
  },
  {
    name_zh: "沙丁鱼",
    name_en: "Sardine",
    description_zh: "一种常见的海鱼。",
    rarity_zh: "30 猛冲型",
    price: 40,
  },
  {
    name_zh: "鲷鱼",
    name_en: "Bream",
    description_zh: "一种夜间活跃的常见河鱼。",
    rarity_zh: "35 平滑型",
    price: 45,
  },
  {
    name_zh: "大嘴鲈鱼",
    name_en: "Largemouth Bass",
    description_zh: "一种住在湖里的受欢迎鱼类。",
    rarity_zh: "50 混合型",
    price: 100,
  },
  {
    name_zh: "小嘴鲈鱼",
    name_en: "Smallmouth Bass",
    description_zh: "一种对污染很敏感的淡水鱼。",
    rarity_zh: "28 混合型",
    price: 50,
  },
  {
    name_zh: "虹鳟鱼",
    name_en: "Rainbow Trout",
    description_zh: "一种身上有彩虹带的淡水鳟鱼。",
    rarity_zh: "45 混合型",
    price: 65,
  },
  {
    name_zh: "鲑鱼",
    name_en: "Salmon",
    description_zh: "它会游到上游产卵。",
    rarity_zh: "50 混合型",
    price: 75,
  },
  {
    name_zh: "大眼鱼",
    name_en: "Walleye",
    description_zh: "一种在夜间捕捉的淡水鱼。",
    rarity_zh: "45 平滑型",
    price: 105,
  },
  {
    name_zh: "河鲈",
    name_en: "Perch",
    description_zh: "一种冬季淡水鱼。",
    rarity_zh: "35 混合型",
    price: 55,
  },
  {
    name_zh: "鲤鱼",
    name_en: "Carp",
    description_zh: "一种常见的池鱼。",
    rarity_zh: "15 混合型",
    price: 30,
  },
  {
    name_zh: "鲶鱼",
    name_en: "Catfish",
    description_zh: "一种能在小溪里找到的罕见鱼类。",
    rarity_zh: "75 混合型",
    price: 200,
  },
  {
    name_zh: "狗鱼",
    name_en: "Pike",
    description_zh: "一种很难捕捉的淡水鱼。",
    rarity_zh: "60 猛冲型",
    price: 100,
  },
  {
    name_zh: "太阳鱼",
    name_en: "Sunfish",
    description_zh: "一种常见的河鱼。",
    rarity_zh: "30 混合型",
    price: 30,
  },
  {
    name_zh: "红鲻鱼",
    name_en: "Red Mullet",
    description_zh: "从前它们被当做宠物饲养。",
    rarity_zh: "55 平滑型",
    price: 75,
  },
  {
    name_zh: "鲱鱼",
    name_en: "Herring",
    description_zh: "一种常见的海鱼。",
    rarity_zh: "25 猛冲型",
    price: 30,
  },
  {
    name_zh: "鳗鱼",
    name_en: "Eel",
    description_zh: "一种长而滑溜的小鱼。",
    rarity_zh: "70 平滑型",
    price: 85,
  },
  {
    name_zh: "章鱼",
    name_en: "Octopus",
    description_zh: "一种神秘聪明的生物。",
    rarity_zh: "95 下坠型",
    price: 150,
  },
  {
    name_zh: "红鲷鱼",
    name_en: "Red Snapper",
    description_zh: "一种身上是漂亮红色的受欢迎鱼类。",
    rarity_zh: "40 混合型",
    price: 50,
  },
  {
    name_zh: "鱿鱼",
    name_en: "Squid",
    description_zh: "一种可以长得很大的深海生物。",
    rarity_zh: "75 下坠型",
    price: 80,
  },
  {
    name_zh: "海参",
    name_en: "Sea Cucumber",
    description_zh: "一种在海底能找到的黏滑生物。",
    rarity_zh: "40 下坠型",
    price: 75,
  },
  {
    name_zh: "大海参",
    name_en: "Super Cucumber",
    description_zh: "一种稀有紫色品种的海参。",
    rarity_zh: "80 下坠型",
    price: 250,
  },
  {
    name_zh: "鬼鱼",
    name_en: "Ghostfish",
    description_zh: "一种在地下湖里能找到的苍白色的盲鱼。",
    rarity_zh: "50 混合型",
    price: 45,
  },
  {
    name_zh: "石鱼",
    name_en: "Stonefish",
    description_zh: "一种形状像砖块的奇怪鱼类。",
    rarity_zh: "65 下坠型",
    price: 300,
  },
  {
    name_zh: "冰柱鱼",
    name_en: "Ice Pip",
    description_zh: "一种在极寒条件下生长的稀有鱼类。",
    rarity_zh: "85 猛冲型",
    price: 500,
  },
  {
    name_zh: "岩浆鳗鱼",
    name_en: "Lava Eel",
    description_zh: "它可以在炽热的岩浆中生存。",
    rarity_zh: "90 混合型",
    price: 700,
  },
  {
    name_zh: "沙鱼",
    name_en: "Sandfish",
    description_zh: "它用保护色隐藏自己。",
    rarity_zh: "65 混合型",
    price: 75,
  },
  {
    name_zh: "蝎鲤鱼",
    name_en: "Scorpion Carp",
    description_zh: "它和普通的鲤鱼很像，但是它有锋利的毒刺。",
    rarity_zh: "90 猛冲型",
    price: 150,
  },
  {
    name_zh: "比目鱼",
    name_en: "Flounder",
    description_zh: "它生活在底部，所以两只眼睛都在它的头顶上。",
    rarity_zh: "50 下坠型",
    price: 100,
  },
  {
    name_zh: "午夜鲤鱼",
    name_en: "Midnight Carp",
    description_zh: "这种害羞的鱼只在晚上感到舒适。",
    rarity_zh: "55 混合型",
    price: 150,
  },
  {
    name_zh: "鲟鱼",
    name_en: "Sturgeon",
    description_zh: "古老的生物链底层生物，数量一直在减少。雌性的寿命长达 150 年。",
    rarity_zh: "78 混合型",
    price: 200,
  },
  {
    name_zh: "虎纹鳟鱼",
    name_en: "Tiger Trout",
    description_zh: "一种不能繁殖后代的稀有杂交鳟鱼。",
    rarity_zh: "60 猛冲型",
    price: 150,
  },
  {
    name_zh: "大头鱼",
    name_en: "Bullhead",
    description_zh: "鲶鱼的近亲，以湖底的多种食物为食。",
    rarity_zh: "46 平滑型",
    price: 75,
  },
  {
    name_zh: "罗非鱼",
    name_en: "Tilapia",
    description_zh: "一种主要食素、喜爱温水的鱼。",
    rarity_zh: "50 混合型",
    price: 75,
  },
  {
    name_zh: "鲢鱼",
    name_en: "Chub",
    description_zh: "一种常见的淡水鱼，因贪吃的食性而广为人知。",
    rarity_zh: "35 猛冲型",
    price: 50,
  },
  {
    name_zh: "麻哈脂鲤",
    name_en: "Dorado",
    description_zh: "凶猛的肉食鱼，有着绚烂的橙色鳞片。",
    rarity_zh: "78 混合型",
    price: 100,
  },
  {
    name_zh: "青花鱼",
    name_en: "Albacore",
    description_zh: "喜欢温度的\"交界处\"，即指冷水与温水交界的地方。",
    rarity_zh: "60 混合型",
    price: 75,
  },
  {
    name_zh: "西鲱",
    name_en: "Shad",
    description_zh: "结群生活在海里，但会回到河里产卵。",
    rarity_zh: "45 平滑型",
    price: 60,
  },
  {
    name_zh: "蛇齿单线鱼",
    name_en: "Lingcod",
    description_zh: "可怕的捕食者，会吞下一切可以吃下的东西。",
    rarity_zh: "85 混合型",
    price: 120,
  },
  {
    name_zh: "大比目鱼",
    name_en: "Halibut",
    description_zh: "形状扁平、居住在大洋底的鱼。",
    rarity_zh: "50 下坠型",
    price: 80,
  },
  {
    name_zh: "木跃鱼",
    name_en: "Woodskip",
    description_zh: "一种十分敏感的鱼，只能在森林深处的水池中生存。",
    rarity_zh: "50 混合型",
    price: 75,
  },
  {
    name_zh: "虚空鲑鱼",
    name_en: "Void Salmon",
    description_zh: "一条鲑鱼，被虚空力量所扭曲。新鲜的肉是墨黑色的，但当暴露于空气中时很快变成粉红色的了。",
    rarity_zh: "80 混合型",
    price: 150,
  },
  {
    name_zh: "史莱姆鱼",
    name_en: "Slimejack",
    description_zh: "它身上裹了厚厚一层粘液，拿在手里总是要滑脱！",
    rarity_zh: "55 猛冲型",
    price: 100,
  },
  {
    name_zh: "黄貂鱼",
    name_en: "Stingray",
    description_zh: "虽然有毒刺，但这种鱼很害羞，喜欢避开人类。",
    rarity_zh: "80 下坠型",
    price: 180,
  },
  {
    name_zh: "狮子鱼",
    name_en: "Lionfish",
    description_zh: "好斗的食肉性鱼，有毒刺。",
    rarity_zh: "50 平滑型",
    price: 100,
  },
  {
    name_zh: "蓝铁饼鱼",
    name_en: "Blue Discus",
    description_zh: "色彩鲜艳的热带鱼，在水族馆很受欢迎。",
    rarity_zh: "60 猛冲型",
    price: 120,
  },
  {
    name_zh: "虾虎鱼",
    name_en: "Goby",
    description_zh: "有些虾虎鱼能攀上瀑布。",
    rarity_zh: "55 猛冲型",
    price: 150,
  },
  {
    name_zh: "午夜鱿鱼",
    name_en: "Midnight Squid",
    description_zh: "海洋暮色深处陌生且神秘的居民。",
    rarity_zh: "普通",
    price: 100,
  },
  {
    name_zh: "幽灵鱼",
    name_en: "Spook Fish",
    description_zh: "巨大的眼睛可以检测到猎物微弱的侧影。",
    rarity_zh: "普通",
    price: 220,
  },
  {
    name_zh: "水滴鱼",
    name_en: "Blobfish",
    description_zh: "这些古怪的生物漂浮在海底上，吃掉所经之地的任何可食材料。",
    rarity_zh: "普通",
    price: 500,
  },
  {
    name_zh: "绯红鱼",
    name_en: "Crimsonfish",
    description_zh: "它住在深海里但是喜欢在温暖的夏天产卵。",
    rarity_zh: "传说",
    price: 1500,
  },
  {
    name_zh: "鮟鱇鱼",
    name_en: "Angler",
    description_zh: "它用发光的拟饵来吸引猎物。",
    rarity_zh: "传说",
    price: 900,
  },
  {
    name_zh: "传说之鱼",
    name_en: "Legend",
    description_zh: "万鱼之王！传说它永远不会被抓到。",
    rarity_zh: "传说",
    price: 5000,
  },
  {
    name_zh: "冰川鱼",
    name_en: "Glacierfish",
    description_zh: "会在冰川的底部搭巢。",
    rarity_zh: "传说",
    price: 1000,
  },
  {
    name_zh: "变种鲤鱼",
    name_en: "Mutant Carp",
    description_zh: "下水道中古怪的水让这条鲤鱼变得畸形了。",
    rarity_zh: "传说",
    price: 1000,
  },
  {
    name_zh: "绯红鱼之子",
    name_en: "Son of Crimsonfish",
    description_zh: "它在温暖的夏水中孵化而出，追随父亲的足迹。",
    rarity_zh: "传说",
    price: 1500,
  },
  {
    name_zh: "雌鮟鱇鱼",
    name_en: "Ms. Angler",
    description_zh: "它用发光的拟饵来吸引猎物。",
    rarity_zh: "传说",
    price: 900,
  },
  {
    name_zh: "传说之鱼二代",
    name_en: "Legend II",
    description_zh: "传说之鱼的继任者。",
    rarity_zh: "传说",
    price: 5000,
  },
  {
    name_zh: "小冰川鱼",
    name_en: "Glacierfish Jr.",
    description_zh: "冰川鱼有了子嗣……",
    rarity_zh: "传说",
    price: 1000,
  },
  {
    name_zh: "放射性鲤鱼",
    name_en: "Radioactive Carp",
    description_zh: "在有毒淤泥里待了很多年的鲤鱼。",
    rarity_zh: "传说",
    price: 1000,
  },
  {
    name_zh: "龙虾",
    name_en: "Lobster",
    description_zh: "居住在海中、尾部强壮的大型甲壳纲动物。",
    rarity_zh: "4%",
    price: 120,
  },
  {
    name_zh: "蛤",
    name_en: "Clam",
    description_zh: "有东西曾在这里面住过。",
    rarity_zh: "9%",
    price: 50,
  },
  {
    name_zh: "小龙虾",
    name_en: "Crayfish",
    description_zh: "龙虾的小型淡水亲属。",
    rarity_zh: "21%",
    price: 75,
  },
  {
    name_zh: "螃蟹",
    name_en: "Crab",
    description_zh: "长着两个强壮螯的海生甲壳纲生物。",
    rarity_zh: "8%",
    price: 100,
  },
  {
    name_zh: "鸟蛤",
    name_en: "Cockle",
    description_zh: "一种常见的咸水蛤。",
    rarity_zh: "12%",
    price: 50,
  },
  {
    name_zh: "蚌",
    name_en: "Mussel",
    description_zh: "结群生活的双壳类生物。",
    rarity_zh: "10%",
    price: 30,
  },
  {
    name_zh: "虾",
    name_en: "Shrimp",
    description_zh: "在海洋地层觅食的清道夫。其肉广为人们喜爱。",
    rarity_zh: "10%",
    price: 60,
  },
  {
    name_zh: "蜗牛",
    name_en: "Snail",
    description_zh: "一种分布很广、居住在螺纹外壳中的软体生物。",
    rarity_zh: "20%",
    price: 65,
  },
  {
    name_zh: "玉黍螺",
    name_en: "Periwinkle",
    description_zh: "一种居住在蓝色贝壳里的小型淡水蜗牛。",
    rarity_zh: "21%",
    price: 20,
  },
  {
    name_zh: "牡蛎",
    name_en: "Oyster",
    description_zh: "以滤水的方式觅食。在这个过程中，会清除环境中的有毒有害物质。",
    rarity_zh: "10%",
    price: 40,
  },
];
window.__fishermanBootMarker = "script-started";
const FLAT_FISH_NAMES = new Set([
  "Pufferfish",
  "Eel",
  "Octopus",
  "Squid",
  "Sea Cucumber",
  "Super Cucumber",
  "Stonefish",
  "Lava Eel",
  "Blue Discus",
  "Midnight Squid",
  "Blobfish",
  "Angler",
  "Glacierfish",
  "Mutant Carp",
  "Ms. Angler",
  "Glacierfish Jr.",
  "Radioactive Carp",
  "Clam",
  "Crab",
  "Cockle",
  "Mussel",
  "Snail",
  "Periwinkle",
  "Oyster",
]);

const FISH_ASSETS = FISH_DATABASE.map((fish) => {
  const fileName = `${fish.name_en.replace(/ /g, "_")}.png`;
  const isFlat = FLAT_FISH_NAMES.has(fish.name_en);
  return {
    src: isFlat ? `./public-fish/fish_images/0deg/${fileName}` : `./public-fish/fish_images/45deg/${fileName}`,
    angleType: isFlat ? "flat" : "tilted",
  };
});
const ENCYCLOPEDIA_ASSETS = [...FISH_ASSETS];
const FISH_BASE_ROTATION = 45;
const LONG_PRESS_PROGRESS_DELAY = 200;
const LONG_PRESS_DURATION = 300;
const FISH_LOCATIONS = ["深山湖泊", "海边码头", "森林河流", "地下湖", "珊瑚浅滩"];
const FISH_TIME_WINDOWS = ["上午6:00至晚上7:00", "下午12:00至晚上10:00", "晚上7:00至凌晨2:00", "全天"];
const FISH_EXPRESSION_BY_MOOD = {
  angry: "./ui-assets/dialogs/dialog-expression-angry.png",
  alert: "./ui-assets/dialogs/dialog-expression-alert.png",
  cry: "./ui-assets/dialogs/dialog-expression-cry.png",
  ellipsis: "./ui-assets/dialogs/dialog-expression-ellipsis.png",
  heart: "./ui-assets/dialogs/dialog-expression-heart.png",
  ok: "./ui-assets/dialogs/dialog-expression-ok.png",
  shy: "./ui-assets/dialogs/dialog-expression-shy.png",
  smile: "./ui-assets/dialogs/dialog-expression-smile.png",
};
const FISH_DIALOG_ACTIVE_LIMIT = 1;
const FISH_DIALOG_HISTORY_LIMIT = 6;
const FISH_DIALOG_REACTION_SILENCE = 5.6;
const FISH_DIALOG_DEFAULT_DURATION = 2.4;
const FISH_PERSONALITY_BY_NAME = {
  Anchovy: "lively",
  Carp: "gentle",
  Chub: "gentle",
  Flounder: "gentle",
  Oyster: "gentle",
  Sardine: "lively",
  Sunfish: "lively",
  Goby: "lively",
  "Midnight Carp": "shy",
  Stingray: "shy",
  "Spook Fish": "shy",
  Ghostfish: "shy",
  Pufferfish: "proud",
  Pike: "proud",
  Lionfish: "proud",
  "Scorpion Carp": "proud",
  Octopus: "smart",
  Angler: "smart",
  Squid: "smart",
  "Midnight Squid": "smart",
  Blobfish: "shy",
  Crimsonfish: "legendary",
  Legend: "legendary",
  Glacierfish: "legendary",
  "Mutant Carp": "legendary",
  "Son of Crimsonfish": "legendary",
  "Ms. Angler": "legendary",
  "Legend II": "legendary",
  "Glacierfish Jr.": "legendary",
  "Radioactive Carp": "legendary",
};
const FISH_DIALOG_RULES = [
  {
    id: "clicked_repeatedly",
    type: "reaction",
    priority: 120,
    weight: 3,
    cooldown: 8,
    duration: 2.5,
    expression: "angry",
    texts: ["别一直戳我呀。", "我会烦的。", "真的要生气了。", "停一下，水都乱了。", "我不是按钮。"],
    when: { reasons: ["clickedRepeatedly"], tagsAll: ["clickedRepeatedly"] },
  },
  {
    id: "just_fed",
    type: "reaction",
    priority: 116,
    weight: 4,
    cooldown: 8,
    duration: 2.6,
    expression: "heart",
    texts: ["这口刚刚好。", "唔，满足了。", "今天喜欢你一点点。", "这次投喂很及时。", "好吧，你还挺懂我。"],
    when: { reasons: ["justFed"], tagsAll: ["justFed"] },
  },
  {
    id: "long_pressed",
    type: "reaction",
    priority: 112,
    weight: 2,
    cooldown: 10,
    duration: 2.4,
    expression: "shy",
    texts: ["你盯得也太认真了……", "要看这么久吗？", "被这样看着有点怪。", "你是在研究我？", "好吧，给你看一会儿。"],
    when: { reasons: ["longPressed"], tagsAll: ["longPressed"] },
  },
  {
    id: "selected_for_sell",
    type: "reaction",
    priority: 108,
    weight: 2,
    cooldown: 12,
    duration: 2.3,
    expression: "alert",
    texts: ["等等，你不会要卖掉我吧？", "这个眼神不太妙……", "我突然有点紧张。", "先别急着决定。"],
    when: { reasons: ["selectedForSell"], tagsAll: ["selectedForSell"] },
  },
  {
    id: "just_clicked",
    type: "reaction",
    priority: 102,
    weight: 5,
    cooldown: 6,
    duration: 2,
    expression: "alert",
    texts: ["嗯？", "你在叫我吗？", "刚刚碰到我了。", "怎么啦？", "我有在听。"],
    when: { reasons: ["justClicked"], tagsAll: ["justClicked"], tagsNone: ["clickedRepeatedly"] },
  },
  {
    id: "starving",
    type: "need",
    priority: 94,
    weight: 4,
    cooldown: 10,
    duration: 2.8,
    expression: "cry",
    texts: ["真的饿坏了……", "再没有吃的，我要闹了。", "已经没力气慢慢游了。", "快给我一点吃的……"],
    when: { tagsAll: ["starving"] },
  },
  {
    id: "angry",
    type: "emotion",
    priority: 88,
    weight: 3,
    cooldown: 9,
    duration: 2.5,
    expression: "angry",
    texts: ["现在不想理你。", "离我远一点。", "再碰我就翻脸了。", "我警告过你了。", "今天脾气不太好。"],
    when: { tagsAll: ["angry"] },
  },
  {
    id: "near_food",
    type: "reaction",
    priority: 84,
    weight: 5,
    cooldown: 7,
    duration: 2.2,
    expression: "alert",
    texts: ["嗯？那是给我的吗？", "我闻到吃的了。", "等等，我先过去看看。", "那个小东西能吃吗？"],
    when: { reasons: ["nearFood"], tagsAll: ["nearFood"] },
  },
  {
    id: "hungry",
    type: "need",
    priority: 74,
    weight: 6,
    cooldown: 8,
    duration: 2.6,
    expression: "ellipsis",
    texts: ["肚子有点空了……", "这附近没什么吃的。", "咕噜，想吃点东西。", "水里没有香味了。", "今天要挨饿吗……"],
    when: { tagsAll: ["hungry"], tagsNone: ["starving"] },
  },
  {
    id: "low_mood",
    type: "emotion",
    priority: 58,
    weight: 4,
    cooldown: 9,
    duration: 2.6,
    expression: "cry",
    texts: ["想静一静。", "今天不想太热闹……", "让我慢慢待一会儿。", "有点提不起劲。", "先别打扰我。"],
    when: { tagsAll: ["lowMood"], tagsNone: ["angry"] },
  },
  {
    id: "happy",
    type: "emotion",
    priority: 54,
    weight: 5,
    cooldown: 8,
    duration: 2.4,
    expression: "smile",
    texts: ["今天游起来很轻。", "我现在心情不错。", "这片水真适合转圈。", "有点想多游两圈。", "嗯，今天很好。"],
    when: { tagsAll: ["happy"] },
  },
  {
    id: "gentle_idle",
    type: "speciesFlavor",
    priority: 38,
    weight: 3,
    cooldown: 11,
    duration: 2.5,
    expression: "ok",
    texts: ["慢一点也没关系。", "今天就安安静静地游吧。", "你来了呀。"],
    when: { tagsAll: ["idle", "calm"] },
    personalityTags: ["gentle"],
  },
  {
    id: "lively_idle",
    type: "speciesFlavor",
    priority: 38,
    weight: 3,
    cooldown: 11,
    duration: 2.5,
    expression: "smile",
    texts: ["我刚刚转了一大圈。", "今天想游快一点。", "这里真热闹！"],
    when: { tagsAll: ["idle"] },
    personalityTags: ["lively"],
  },
  {
    id: "shy_idle",
    type: "speciesFlavor",
    priority: 38,
    weight: 3,
    cooldown: 11,
    duration: 2.5,
    expression: "shy",
    texts: ["你别一直看我……", "我在这里就好。", "安静一点也挺好的。"],
    when: { tagsAll: ["idle"] },
    personalityTags: ["shy"],
  },
  {
    id: "proud_idle",
    type: "speciesFlavor",
    priority: 38,
    weight: 3,
    cooldown: 11,
    duration: 2.5,
    expression: "alert",
    texts: ["我可不是随便理人的。", "看归看，别碰太多。", "这片水域我熟得很。"],
    when: { tagsAll: ["idle"] },
    personalityTags: ["proud"],
  },
  {
    id: "smart_idle",
    type: "speciesFlavor",
    priority: 38,
    weight: 3,
    cooldown: 11,
    duration: 2.5,
    expression: "ok",
    texts: ["我刚才已经注意到你了。", "别装作不是你碰的。", "嗯，我在观察。"],
    when: { tagsAll: ["idle"] },
    personalityTags: ["smart"],
  },
  {
    id: "legendary_idle",
    type: "special",
    priority: 44,
    weight: 2,
    cooldown: 13,
    duration: 2.7,
    expression: "ellipsis",
    texts: ["不是每次都能见到我。", "你今天运气不错。", "安静些，别惊动传说。"],
    when: { tagsAll: ["idle"] },
    personalityTags: ["legendary"],
  },
  {
    id: "ambient_idle",
    type: "ambient",
    priority: 30,
    weight: 6,
    cooldown: 10,
    duration: 2.3,
    expression: "smile",
    texts: ["咕噜咕噜。", "今天水很轻。", "这里还挺安静。", "慢慢游也不错。", "这片水流真舒服。", "嗯，适合发呆。"],
    when: { tagsAll: ["idle"] },
  },
];
const ARRIVAL_ROTATION_RESET_RATIO = 0.25;
const NORMAL_TILT_DEGREES = 8;
const BURST_TILT_DEGREES = 28;
const MAX_TILT_SPEED = 34;
const ROTATION_FOLLOW_RATE = 9;
const ENCYCLOPEDIA_PAGE_SIZE = 12;
const BAG_PAGE_SIZE = 4;
const CURRENT_MAP_LOCATION_ID = "aquarium";
const MAP_LOCATIONS = [
  { id: "building1", name: "1号楼", x: 14, y: 34 },
  { id: "angryBirds", name: "横渠小鸽", x: 38, y: 36 },
  { id: "echo", name: "Echo 会议室", x: 60, y: 48 },
  { id: "aquarium", name: "鱼缸报告厅", x: 82, y: 43 },
  { id: "darkroom", name: "暗房报告厅", x: 82, y: 64 },
  { id: "building3", name: "3号楼", x: 81, y: 86 },
];
const FISH_LOCATION_IDS = ["aquarium", "darkroom", "echo", "angryBirds", "building1", "building3"];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const randomBetween = (min, max) => min + Math.random() * (max - min);
const getFishRenderSize = (index) => 48 + (index % 3) * 8;

const parseFishCount = (text) => {
  const match = text.match(/(\d+)\s*\/\s*\d+/);
  return match ? Number(match[1]) : 0;
};

const normalizeFishName = (name) => name.replace(/_/g, " ").replace(/\s+/g, " ").trim();

const getFishNameFromAsset = (src) => {
  const fileName = decodeURIComponent(src.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
  return normalizeFishName(fileName);
};

const getFishDataForAsset = (asset, index) => {
  const assetName = getFishNameFromAsset(asset.src);
  const mapLocationId = FISH_LOCATION_IDS[index % FISH_LOCATION_IDS.length];
  const mapLocation = MAP_LOCATIONS.find((location) => location.id === mapLocationId) ?? MAP_LOCATIONS[0];
  const data = FISH_DATABASE.find((fish) => fish.name_en === assetName) ?? {
    name_zh: assetName,
    name_en: assetName,
    description_zh: "一条正在鱼塘里悠闲游动的鱼。",
    rarity_zh: "普通",
    price: 50,
  };

  return {
    ...data,
    localImage: asset.src,
    baseRotation: asset.angleType === "tilted" ? FISH_BASE_ROTATION : 0,
    location: mapLocation.name,
    mapLocationId,
    timeWindow: FISH_TIME_WINDOWS[index % FISH_TIME_WINDOWS.length],
  };
};

const createFish = (asset, index) => {
  const fish = document.createElement("div");
  fish.className = "fish";
  fish.style.setProperty("--fish-size", `${getFishRenderSize(index)}px`);
  fish.draggable = false;

  const body = document.createElement("div");
  body.className = "fish__body";

  const sprite = document.createElement("img");
  sprite.className = "fish__sprite";
  sprite.src = asset.src;
  sprite.alt = "";
  sprite.draggable = false;

  const mood = document.createElement("div");
  mood.className = "fish__mood fish__mood--place-down";

  body.appendChild(sprite);
  fish.appendChild(body);
  fish.appendChild(mood);
  return fish;
};

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];

const getStageScaleValue = () => Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stage-scale")) || 1;
const getFishPersonalityTag = (assetName) => FISH_PERSONALITY_BY_NAME[assetName] ?? "gentle";
const DIALOG_EDGE_MARGIN = 8;
const DIALOG_PLACEMENT_HYSTERESIS = 24;
const DIALOG_TOP_PRIORITY_RATIO = 0.72;
const DIALOG_PLACEMENT_CLASSNAMES = {
  down: ["fish__mood--place-down"],
  up: ["fish__mood--place-up"],
  left: ["fish__mood--place-left"],
  right: ["fish__mood--place-right"],
};
const TEXT_DIALOG_ASSETS = {
  down: {
    src: "./ui-assets/dialogs/dialog-empty-medium.svg",
    width: 176,
    height: 124,
    paddingTop: 18,
    paddingRight: 20,
    paddingBottom: 48,
    paddingLeft: 20,
  },
  up: {
    src: "./ui-assets/dialogs/dialog-empty-medium-up.svg",
    width: 176,
    height: 124,
    paddingTop: 48,
    paddingRight: 20,
    paddingBottom: 18,
    paddingLeft: 20,
  },
  left: {
    src: "./ui-assets/dialogs/dialog-empty-medium-left.svg",
    width: 136,
    height: 176,
    paddingTop: 24,
    paddingRight: 44,
    paddingBottom: 34,
    paddingLeft: 18,
  },
  right: {
    src: "./ui-assets/dialogs/dialog-empty-medium-right.svg",
    width: 136,
    height: 176,
    paddingTop: 24,
    paddingRight: 18,
    paddingBottom: 34,
    paddingLeft: 44,
  },
};
const EXPRESSION_DIALOG_SIZE = {
  width: 46,
  height: 46,
};
let activeFishLayerBounds = {
  left: 0,
  top: 0,
  width: 402,
  height: 875,
};

const setMoodElementPlacement = (moodElement, placement, isText) => {
  const visibilityClass = moodElement.classList.contains("is-visible") ? " is-visible" : "";
  moodElement.className = `fish__mood ${DIALOG_PLACEMENT_CLASSNAMES[placement].join(" ")}${isText ? " fish__mood--text" : ""}${visibilityClass}`;
};

const applyTextDialogLayout = (moodElement, layout) => {
  moodElement.style.setProperty("--mood-width", `${layout.width}px`);
  moodElement.style.setProperty("--mood-bubble-width", `${layout.width}px`);
  moodElement.style.setProperty("--mood-bubble-height", `${layout.height}px`);
  moodElement.style.setProperty("--mood-padding-top", `${layout.paddingTop}px`);
  moodElement.style.setProperty("--mood-padding-right", `${layout.paddingRight}px`);
  moodElement.style.setProperty("--mood-padding-bottom", `${layout.paddingBottom}px`);
  moodElement.style.setProperty("--mood-padding-left", `${layout.paddingLeft}px`);
};

const clearTextDialogLayout = (moodElement) => {
  moodElement.style.removeProperty("--mood-width");
  moodElement.style.removeProperty("--mood-bubble-width");
  moodElement.style.removeProperty("--mood-bubble-height");
  moodElement.style.removeProperty("--mood-padding-top");
  moodElement.style.removeProperty("--mood-padding-right");
  moodElement.style.removeProperty("--mood-padding-bottom");
  moodElement.style.removeProperty("--mood-padding-left");
};

const buildTextDialogBoxMap = () => ({
  down: { width: TEXT_DIALOG_ASSETS.down.width, height: TEXT_DIALOG_ASSETS.down.height },
  up: { width: TEXT_DIALOG_ASSETS.up.width, height: TEXT_DIALOG_ASSETS.up.height },
  left: { width: TEXT_DIALOG_ASSETS.left.width, height: TEXT_DIALOG_ASSETS.left.height },
  right: { width: TEXT_DIALOG_ASSETS.right.width, height: TEXT_DIALOG_ASSETS.right.height },
});

const buildExpressionDialogBoxMap = () => ({
  down: { ...EXPRESSION_DIALOG_SIZE },
  up: { ...EXPRESSION_DIALOG_SIZE },
  left: { ...EXPRESSION_DIALOG_SIZE },
  right: { ...EXPRESSION_DIALOG_SIZE },
});

const resolveMoodPlacement = (state, bounds, dialogBoxMap) => {
  const visualX = state.x + state.size / 2;
  const visualY = state.visualY ?? state.y;
  const currentPlacement = state.moodPlacement ?? "down";
  const topRequiredSpace =
    dialogBoxMap.down.height * DIALOG_TOP_PRIORITY_RATIO +
    DIALOG_EDGE_MARGIN -
    (currentPlacement === "up" ? DIALOG_PLACEMENT_HYSTERESIS : 0);
  const rightRequiredSpace =
    dialogBoxMap.left.width + DIALOG_EDGE_MARGIN - (currentPlacement === "left" ? DIALOG_PLACEMENT_HYSTERESIS : 0);
  const leftRequiredSpace =
    dialogBoxMap.right.width + DIALOG_EDGE_MARGIN - (currentPlacement === "right" ? DIALOG_PLACEMENT_HYSTERESIS : 0);
  const topSpace = visualY;
  const rightSpace = bounds.width - visualX;
  const leftSpace = visualX;
  const placementFits = {
    up: topSpace < topRequiredSpace,
    left: rightSpace < rightRequiredSpace && topSpace >= topRequiredSpace,
    right: leftSpace < leftRequiredSpace && topSpace >= topRequiredSpace,
    down: topSpace >= topRequiredSpace && rightSpace >= rightRequiredSpace && leftSpace >= leftRequiredSpace,
  };

  if (state.moodElement?.classList.contains("is-visible") && placementFits[currentPlacement]) {
    const lockedLayout = dialogBoxMap[currentPlacement];
    return {
      placement: currentPlacement,
      classNames: DIALOG_PLACEMENT_CLASSNAMES[currentPlacement],
      logicalWidth: lockedLayout.width,
      logicalHeight: lockedLayout.height,
    };
  }

  let placement = "down";
  if (topSpace < topRequiredSpace) {
    placement = "up";
  } else if (rightSpace < rightRequiredSpace) {
    placement = "left";
  } else if (leftSpace < leftRequiredSpace) {
    placement = "right";
  }

  const layout = dialogBoxMap[placement];
  return {
    placement,
    classNames: DIALOG_PLACEMENT_CLASSNAMES[placement],
    logicalWidth: layout.width,
    logicalHeight: layout.height,
  };
};

const getDialogueBoxMap = (dialogue) => (dialogue?.mode === "text" ? buildTextDialogBoxMap() : buildExpressionDialogBoxMap());

const pushRecentValue = (items, value, limit = FISH_DIALOG_HISTORY_LIMIT) => {
  if (!value) {
    return items;
  }
  const nextItems = [...items.filter((item) => item !== value), value];
  return nextItems.slice(-limit);
};

const buildFishDialogueContext = (state, reason = "ambient") => {
  const tags = new Set(["idle"]);
  const now = performance.now();

  if (state.hunger >= 70) {
    tags.add("hungry");
  }
  if (state.hunger >= 88) {
    tags.add("starving");
  }
  if (state.mood >= 78 && state.annoyance < 25) {
    tags.add("happy");
  }
  if (state.mood <= 35) {
    tags.add("lowMood");
  }
  if (state.annoyance >= 45) {
    tags.add("annoyed");
  }
  if (state.annoyance >= 70) {
    tags.add("angry");
  }
  if (state.foodTarget) {
    tags.add("nearFood");
    tags.delete("idle");
  }
  if (state.hunger < 60 && state.mood > 55 && state.annoyance < 30) {
    tags.add("calm");
  }
  if (reason) {
    tags.add(reason);
  }
  if (now - state.lastFedAt < 2200) {
    tags.add("justFed");
  }
  if (now - state.lastLongPressedAt < 1800) {
    tags.add("longPressed");
  }
  if (now - state.lastClickedAt < 1200) {
    tags.add("justClicked");
  }
  if (now - state.lastRepeatedClickAt < 1400) {
    tags.add("clickedRepeatedly");
  }
  if (now - state.lastSellSelectedAt < 1600) {
    tags.add("selectedForSell");
  }
  tags.add(`personality:${state.personalityTag}`);

  return {
    reason,
    tags,
    timeMs: now,
    personalityTag: state.personalityTag,
    assetName: state.assetName,
    mood: state.mood,
    hunger: state.hunger,
    annoyance: state.annoyance,
  };
};

const matchFishDialogueRule = (rule, context) => {
  const { when = {} } = rule;
  const { tags } = context;

  if (when.reasons?.length && !when.reasons.includes(context.reason)) {
    return false;
  }
  if (when.tagsAll?.some((tag) => !tags.has(tag))) {
    return false;
  }
  if (when.tagsAny?.length && !when.tagsAny.some((tag) => tags.has(tag))) {
    return false;
  }
  if (when.tagsNone?.some((tag) => tags.has(tag))) {
    return false;
  }
  if (typeof when.moodMin === "number" && context.mood < when.moodMin) {
    return false;
  }
  if (typeof when.moodMax === "number" && context.mood > when.moodMax) {
    return false;
  }
  if (typeof when.hungerMin === "number" && context.hunger < when.hungerMin) {
    return false;
  }
  if (typeof when.hungerMax === "number" && context.hunger > when.hungerMax) {
    return false;
  }
  if (typeof when.annoyanceMin === "number" && context.annoyance < when.annoyanceMin) {
    return false;
  }
  if (typeof when.annoyanceMax === "number" && context.annoyance > when.annoyanceMax) {
    return false;
  }
  if (rule.personalityTags?.length && !rule.personalityTags.includes(context.personalityTag)) {
    return false;
  }
  return true;
};

const pickFishDialogueText = (state, rule) => {
  const texts = Array.isArray(rule.texts) ? rule.texts : [rule.texts];
  const filteredTexts = texts.filter((text) => text && text !== state.lastDialogText);
  return pickRandom(filteredTexts.length ? filteredTexts : texts);
};

const pickFishDialogue = (state, context) => {
  const matchedRules = FISH_DIALOG_RULES.filter((rule) => matchFishDialogueRule(rule, context));
  if (!matchedRules.length) {
    return null;
  }

  const scoredRules = matchedRules
    .map((rule) => {
      let score = rule.priority + Math.random() * rule.weight;
      if (state.recentDialogIds.includes(rule.id)) {
        score -= 32;
      }
      if (state.recentDialogTypes.includes(rule.type)) {
        score -= 14;
      }
      if (state.lastDialogType === rule.type) {
        score -= 8;
      }
      if (rule.personalityTags?.includes(context.personalityTag)) {
        score += 4;
      }
      return { rule, score };
    })
    .sort((a, b) => b.score - a.score);

  const selectedRule = scoredRules[0]?.rule;
  if (!selectedRule) {
    return null;
  }

  return {
    id: selectedRule.id,
    type: selectedRule.type,
    text: pickFishDialogueText(state, selectedRule),
    expression: selectedRule.expression,
    cooldown: selectedRule.cooldown ?? 8,
    duration: selectedRule.duration ?? FISH_DIALOG_DEFAULT_DURATION,
  };
};

const renderFishDialogue = (state, dialogue) => {
  const placementInfo = resolveMoodPlacement(state, activeFishLayerBounds, getDialogueBoxMap(dialogue));
  state.moodPlacement = placementInfo.placement;
  state.moodDialogMode = dialogue.mode;
  state.moodPlacementLocked = true;

  if (dialogue.mode === "expressionOnly") {
    clearTextDialogLayout(state.moodElement);
    setMoodElementPlacement(state.moodElement, placementInfo.placement, false);
    const icon = document.createElement("img");
    icon.className = "fish__mood-frame";
    icon.src = FISH_EXPRESSION_BY_MOOD[dialogue.expression] ?? FISH_EXPRESSION_BY_MOOD.smile;
    icon.alt = "";
    state.moodElement.replaceChildren(icon);
  } else {
    const asset = TEXT_DIALOG_ASSETS[placementInfo.placement];
    setMoodElementPlacement(state.moodElement, placementInfo.placement, true);
    applyTextDialogLayout(state.moodElement, asset);
    const bubble = document.createElement("span");
    bubble.className = `fish__mood-bubble fish__mood-bubble--tail-${placementInfo.placement}`;
    const background = document.createElement("img");
    background.className = "fish__mood-bubble-bg";
    background.src = asset.src;
    background.alt = "";

    const text = document.createElement("span");
    text.className = "fish__mood-text";
    text.textContent = dialogue.text;
    bubble.append(background, text);
    state.moodElement.replaceChildren(bubble);
  }

  state.moodElement.classList.add("is-visible");
  state.moodBubbleWidth = placementInfo.logicalWidth;
  state.moodBubbleHeight = placementInfo.logicalHeight;
};

const countVisibleFishDialogues = (fishStates) =>
  fishStates.reduce((count, fishState) => count + (fishState.moodElement.classList.contains("is-visible") ? 1 : 0), 0);

const showFishDialogue = (state, fishStates, reason = "ambient", { force = false } = {}) => {
  const context = buildFishDialogueContext(state, reason);
  const visibleDialogues = countVisibleFishDialogues(fishStates);

  if (!force) {
    if (reason === "ambient" && Math.random() < 0.72) {
      return false;
    }
    if (context.timeMs < state.dialogSilenceUntil) {
      return false;
    }
    if (state.moodElement.classList.contains("is-visible")) {
      return false;
    }
    if (visibleDialogues >= FISH_DIALOG_ACTIVE_LIMIT) {
      return false;
    }
  }

  const dialogue = pickFishDialogue(state, context);
  if (!dialogue?.text) {
    return false;
  }

  dialogue.mode = shouldShowTextDialogue(dialogue, reason, force) ? "text" : "expressionOnly";

  renderFishDialogue(state, dialogue);
  state.moodDuration = dialogue.duration;
  state.moodCooldown = dialogue.cooldown + randomBetween(2.4, 5.4);
  state.lastDialogId = dialogue.id;
  state.lastDialogType = dialogue.type;
  state.lastDialogText = dialogue.text;
  state.lastDialogAt = context.timeMs;
  state.recentDialogIds = pushRecentValue(state.recentDialogIds, dialogue.id);
  state.recentDialogTypes = pushRecentValue(state.recentDialogTypes, dialogue.type);
  state.dialogSilenceUntil =
    dialogue.type === "reaction" ? context.timeMs + FISH_DIALOG_REACTION_SILENCE : state.dialogSilenceUntil;
  return true;
};

const shouldShowTextDialogue = (dialogue, reason, force) => {
  if (force) {
    return dialogue.type === "reaction" || dialogue.type === "need";
  }
  if (dialogue.type === "need") {
    return true;
  }
  if (dialogue.type === "reaction") {
    return Math.random() < 0.45;
  }
  if (dialogue.type === "emotion") {
    return Math.random() < 0.18;
  }
  return Math.random() < 0.08;
};

const preloadPixelImages = (sources) => {
  const uniqueSources = [...new Set(sources)];
  const preloadedImages = [];
  let index = 0;

  const loadNextBatch = (deadline) => {
    while (index < uniqueSources.length && (!deadline || deadline.timeRemaining() > 4)) {
      const image = new Image();
      image.decoding = "async";
      image.src = uniqueSources[index];
      image.decode?.().catch(() => {});
      preloadedImages.push(image);
      index += 1;
    }

    if (index < uniqueSources.length) {
      schedulePreload();
    }
  };

  const schedulePreload = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadNextBatch, { timeout: 1200 });
      return;
    }
    window.setTimeout(() => loadNextBatch(), 160);
  };

  schedulePreload();
  return preloadedImages;
};

const PLAYER_STATE_STORAGE_KEY = "fisherman-player-state-v1";
const DEVICE_PROTOCOL_VERSION = 1;
const APP_VERSION = "0.3.0";
const CLOUD_POLL_INTERVAL_MS = 3500;
const DRIFT_BOTTLE_API_PATH = "/api/drift-bottles";
const MAX_ROD_LEVEL = 15;
const EXPERIENCE_GOALS_BY_LEVEL = {
  1: 120,
  2: 170,
  3: 230,
  4: 300,
  5: 390,
  6: 510,
  7: 650,
  8: 820,
  9: 1020,
  10: 1250,
  11: 1520,
  12: 1840,
  13: 2210,
  14: 2650,
};
const ROD_STAGE_CONFIG = [
  {
    minLevel: 1,
    maxLevel: 5,
    stage: 1,
    rodName: "烧火棍",
    rodLabel: "初级钓竿",
    rodAsset: "./ui-assets/tools/rod-set/rod-basic-bamboo.png",
  },
  {
    minLevel: 6,
    maxLevel: 10,
    stage: 2,
    rodName: "潮火捍",
    rodLabel: "进阶钓竿",
    rodAsset: "./ui-assets/tools/rod-set/rod-advanced-river-mech.png",
  },
  {
    minLevel: 11,
    maxLevel: MAX_ROD_LEVEL,
    stage: 3,
    rodName: "星海传说",
    rodLabel: "传说钓竿",
    rodAsset: "./ui-assets/tools/rod-set/rod-legend-starsea.png",
  },
];
const FISH_EXP_TIER_RULES = [
  { tier: "T1", minPrice: 20, maxPrice: 49 },
  { tier: "T2", minPrice: 50, maxPrice: 99 },
  { tier: "T3", minPrice: 100, maxPrice: 199 },
  { tier: "T4", minPrice: 200, maxPrice: 499 },
  { tier: "T5", minPrice: 500, maxPrice: 999 },
  { tier: "T6", minPrice: 1000, maxPrice: Number.POSITIVE_INFINITY },
];
const FISH_EXP_REWARD_BY_STAGE = {
  1: { T1: 8, T2: 14, T3: 24, T4: 40, T5: 68, T6: 110 },
  2: { T1: 6, T2: 12, T3: 24, T4: 40, T5: 68, T6: 110 },
  3: { T1: 4, T2: 8, T3: 18, T4: 40, T5: 68, T6: 110 },
};
const SUPABASE_URL = "https://mxlzmvuwuauxyivifkwx.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14bHptdnV3dWF1eHlpdmlma3d4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxMzkxOTAsImV4cCI6MjA5NTcxNTE5MH0.9JiTIuPooKYhYz89oQ83IxR3hkMsVvaVzszTedFZT40";
const SUPABASE_REST_URL = `${SUPABASE_URL}/rest/v1`;
const DEFAULT_CLOUD_API_PORT = "8124";
const SUPABASE_REFRESH_INTERVAL_MS = 8000;
const resolveDefaultCloudBaseUrl = () => {
  const query = new URLSearchParams(window.location.search);
  const queryBaseUrl = query.get("cloud");
  if (queryBaseUrl) {
    return queryBaseUrl.replace(/\/$/, "");
  }

  const protocol = window.location.protocol === "https:" ? "https:" : "http:";
  const host = window.location.hostname || "127.0.0.1";
  const port = window.location.port || (window.location.protocol === "file:" ? DEFAULT_CLOUD_API_PORT : "");
  return `${protocol}//${host}${port ? `:${port}` : ""}`;
};
const DEFAULT_CLOUD_BASE_URL = resolveDefaultCloudBaseUrl();
const DEFAULT_PLAYER_ID = "player_1";
const DEFAULT_DEVICE_ID = "esp32c3-demo-001";
const TEST_DEVICE_BOARD = "ESP32-C3 Pro";
const TARGET_DEVICE_BOARD = "ESP32S3Touch";
const DRIFT_BOTTLE_FLOATING_LIMIT = 6;
const DRIFT_BOTTLE_SIZE = 112;
const DRIFT_BOTTLE_PAGE_SIZE = 3;
const isLocalDebugHost =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1" ||
  window.location.protocol === "file:";
const reportFishermanInitError = (error) => {
  window.__fishermanInitError = {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error && error.stack ? error.stack : "",
  };
};

const createId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const parseNumericText = (text) => Number((text ?? "").replace(/[^\d]/g, "")) || 0;
const safeParseJson = (value, fallback = null) => {
  try {
    return JSON.parse(value);
  } catch (_error) {
    return fallback;
  }
};
const safeStorageGet = (key, fallback = null) => {
  try {
    const value = window.localStorage.getItem(key);
    return value ?? fallback;
  } catch (_error) {
    return fallback;
  }
};
const safeStorageSet = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (_error) {
    return false;
  }
};
const createSupabaseHeaders = ({ prefer } = {}) => {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };
  if (prefer) {
    headers.Prefer = prefer;
  }
  return headers;
};
const requestSupabaseRest = async (table, { method = "GET", query = "", body, prefer } = {}) => {
  const response = await fetch(`${SUPABASE_REST_URL}/${table}${query}`, {
    method,
    cache: "no-store",
    headers: createSupabaseHeaders({ prefer }),
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Supabase HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
};
const getExperienceGoalForLevel = (level) => {
  const safeLevel = Math.max(1, Math.floor(level) || 1);
  if (safeLevel >= MAX_ROD_LEVEL) {
    return 0;
  }
  return EXPERIENCE_GOALS_BY_LEVEL[safeLevel] ?? 0;
};
const getRodStageForLevel = (level) => {
  const safeLevel = clamp(Math.floor(level) || 1, 1, MAX_ROD_LEVEL);
  return (
    ROD_STAGE_CONFIG.find((config) => safeLevel >= config.minLevel && safeLevel <= config.maxLevel) ?? ROD_STAGE_CONFIG[0]
  );
};
const getFishExpTierByPrice = (price) => {
  const safePrice = Math.max(0, Math.floor(Number(price) || 0));
  return FISH_EXP_TIER_RULES.find((rule) => safePrice >= rule.minPrice && safePrice <= rule.maxPrice)?.tier ?? "T1";
};
const getCatchExpReward = (fishDetail, level) => {
  const stage = getRodStageForLevel(level).stage;
  const tier = getFishExpTierByPrice(fishDetail?.price);
  return FISH_EXP_REWARD_BY_STAGE[stage]?.[tier] ?? FISH_EXP_REWARD_BY_STAGE[1].T1;
};
const formatClockTime = (timestamp) =>
  new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(timestamp));

const initFishPond = () => {
  if (window.__fishermanAppInitialized) {
    window.__fishermanBootMarker = "init-skipped-already-initialized";
    return;
  }
  window.__fishermanAppInitialized = true;
  window.__fishermanBootMarker = "init-started";
  const homeScreen = document.querySelector(".home-screen");
  const fishLayer = document.querySelector(".fish-layer");
  const aquariumArea = document.querySelector(".aquarium-area");
  const pondValue = document.querySelector(".stats-panel .stat-row:nth-child(2) .stat-value");
  const coinValue = document.querySelector(".stats-panel .stat-row:nth-child(1) .stat-value");
  const rechargeButton = document.querySelector(".stat-action-button--recharge");
  const isMobileLikeViewport = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 900;
  const progressFill = document.querySelector(".progress-bar__fill");
  const levelValue = document.querySelector(".top-progress__level");
  const expValue = document.querySelector(".top-progress__exp");
  const detailModal = document.querySelector(".fish-detail");
  const detailBackdrop = document.querySelector(".fish-detail__backdrop");
  const detailClose = document.querySelector(".fish-detail__close");
  const sellLayer = document.querySelector(".sell-layer");
  const sellAmount = document.querySelector(".sell-layer__amount");
  const sellButton = document.querySelector(".sell-layer__button");
  const mapButton = document.querySelector(".side-nav__item--map");
  const encyclopediaButton = document.querySelector(".side-nav__item--encyclopedia");
  const bagButton = document.querySelector(".side-nav__item--bag");
  const mapModal = document.querySelector(".map-modal");
  const mapBackdrop = document.querySelector(".map-modal__backdrop");
  const mapClose = document.querySelector(".map-modal__close");
  const mapViewport = document.querySelector(".map-modal__viewport");
  const mapMarkers = document.querySelector(".map-modal__markers");
  const mapLocationText = document.querySelector(".map-modal__location");
  const mapNearbyText = document.querySelector(".map-modal__nearby");
  const newEntryModal = document.querySelector(".new-entry-modal");
  const newEntryBackdrop = document.querySelector(".new-entry-modal__backdrop");
  const newEntryFish = document.querySelector(".new-entry-modal__fish");
  const newEntryName = document.querySelector(".new-entry-modal__name");
  const catchRewardOverlay = document.querySelector(".catch-reward-overlay");
  const catchRewardFish = document.querySelector(".catch-reward-overlay__fish");
  const catchRewardName = document.querySelector(".catch-reward-overlay__name");
  const catchRewardCount = document.querySelector(".catch-reward-overlay__count");
  const encyclopediaModal = document.querySelector(".encyclopedia-modal");
  const encyclopediaBackdrop = document.querySelector(".encyclopedia-modal__backdrop");
  const encyclopediaClose = document.querySelector(".encyclopedia-modal__close");
  const encyclopediaGrid = document.querySelector(".encyclopedia-modal__grid");
  const encyclopediaInfo = document.querySelector(".encyclopedia-modal__info");
  const encyclopediaPrev = document.querySelector(".encyclopedia-modal__page--prev");
  const encyclopediaNext = document.querySelector(".encyclopedia-modal__page--next");
  const encyclopediaCount = document.querySelector(".encyclopedia-modal__count");
  const bagDrawer = document.querySelector(".bag-drawer");
  const bagSlots = document.querySelector(".bag-drawer__slots");
  const bagPrev = document.querySelector(".bag-drawer__page--prev");
  const bagNext = document.querySelector(".bag-drawer__page--next");
  const dragGhost = document.querySelector(".drag-ghost");
  const driftBottleButton = document.querySelector(".drift-bottle-button");
  const driftBottleBadge = document.querySelector(".drift-bottle-button__badge");
  const driftBottleModal = document.querySelector(".drift-bottle-modal");
  const driftBottleBackdrop = document.querySelector(".drift-bottle-modal__backdrop");
  const driftBottleClose = document.querySelector(".drift-bottle-modal__close");
  const driftBottleStatus = document.querySelector(".drift-bottle-modal__status");
  const driftBottleTabs = [...document.querySelectorAll(".drift-bottle-modal__tab")];
  const driftBottleViews = [...document.querySelectorAll(".drift-bottle-modal__view")];
  const driftBottleAliasInput = document.querySelector(".drift-bottle-modal__alias");
  const driftBottleTextarea = document.querySelector(".drift-bottle-modal__textarea");
  const driftBottleCount = document.querySelector(".drift-bottle-modal__count");
  const driftBottleSendButton = document.querySelector(".drift-bottle-modal__send");
  const driftBottleNotesTotal = document.querySelector(".drift-bottle-modal__notes-total");
  const driftBottleList = document.querySelector(".drift-bottle-modal__list");
  const driftBottlePrevPage = document.querySelector(".drift-bottle-modal__page--prev");
  const driftBottleNextPage = document.querySelector(".drift-bottle-modal__page--next");
  const driftBottlePageIndicator = document.querySelector(".drift-bottle-modal__page-indicator");
  const fishingRodButton = document.querySelector(".fishing-rod-button");
  const rodPanel = document.querySelector(".rod-panel");
  const rodPanelBackdrop = document.querySelector(".rod-panel__backdrop");
  const rodPanelClose = document.querySelector(".rod-panel__close");
  const rodPanelRodName = document.querySelector(".rod-panel__rod-name");
  const rodPanelRodLevel = document.querySelector(".rod-panel__rod-level");
  const rodPanelHeroImage = document.querySelector(".rod-panel__hero-image");
  const rodPanelIdentityStatus = document.querySelector(".rod-panel__identity-status");
  const rodPanelIdentityName = document.querySelector(".rod-panel__identity-name");
  const rodPanelIdentityBadge = document.querySelector(".rod-panel__identity-badge");
  const rodPanelAvatarImage = document.querySelector(".rod-panel__avatar-image");
  const rodPanelAvatarInput = document.querySelector(".rod-panel__avatar-input");
  const rodPanelItems = document.querySelector(".rod-panel__items");
  const rodPanelSkills = document.querySelector(".rod-panel__skills");
  const rodPanelDetail = document.querySelector(".rod-panel__detail");
  const rodPanelDetailTitle = document.querySelector(".rod-panel__detail-title");
  const rodPanelDetailText = document.querySelector(".rod-panel__detail-text");
  const deviceStatus = document.querySelector(".device-bridge__status");
  const deviceUrlInput = document.querySelector(".device-bridge__url");
  const playerIdInput = document.querySelector(".device-bridge__player-id");
  const cloudDeviceIdInput = document.querySelector(".device-bridge__device-id");
  const deviceConnectButton = document.querySelector(".device-bridge__button--connect");
  const deviceSimulateButton = document.querySelector(".device-bridge__button--simulate");
  const hudBagRewardButton = document.querySelector(".hud-test-button--bag-reward");
  const hudNewEntryButton = document.querySelector(".hud-test-button--new-entry");
  const hudAddFishButton = document.querySelector(".hud-test-button--add-fish");
  const deviceIdMetric = document.querySelector(".device-bridge__metric--device-id");
  const deviceSyncMetric = document.querySelector(".device-bridge__metric--sync");
  const deviceEventText = document.querySelector(".device-bridge__event");
  const deviceProtocolText = document.querySelector(".device-bridge__protocol-text");

  if (
    !homeScreen ||
    !fishLayer ||
    !aquariumArea ||
    !pondValue ||
    !coinValue ||
    !rechargeButton ||
    !progressFill ||
    !levelValue ||
    !expValue ||
    !detailModal ||
    !sellLayer ||
    !sellAmount ||
    !sellButton ||
    !mapButton ||
    !encyclopediaButton ||
    !bagButton ||
    !mapModal ||
    !mapViewport ||
    !mapMarkers ||
    !mapLocationText ||
    !mapNearbyText ||
    !newEntryModal ||
    !newEntryFish ||
    !newEntryName ||
    !catchRewardOverlay ||
    !catchRewardFish ||
    !catchRewardName ||
    !catchRewardCount ||
    !encyclopediaModal ||
    !encyclopediaGrid ||
    !encyclopediaInfo ||
    !encyclopediaPrev ||
    !encyclopediaNext ||
    !encyclopediaCount ||
    !bagDrawer ||
    !bagSlots ||
    !bagPrev ||
    !bagNext ||
    !dragGhost ||
    !driftBottleButton ||
    !driftBottleBadge ||
    !driftBottleModal ||
    !driftBottleStatus ||
    !driftBottleTabs.length ||
    !driftBottleViews.length ||
    !driftBottleAliasInput ||
    !driftBottleTextarea ||
    !driftBottleCount ||
    !driftBottleSendButton ||
    !driftBottleNotesTotal ||
    !driftBottleList ||
    !driftBottlePrevPage ||
    !driftBottleNextPage ||
    !driftBottlePageIndicator ||
    !fishingRodButton ||
    !rodPanel ||
    !rodPanelRodName ||
    !rodPanelRodLevel ||
    !rodPanelHeroImage ||
    !rodPanelIdentityStatus ||
    !rodPanelIdentityName ||
    !rodPanelIdentityBadge ||
    !rodPanelAvatarImage ||
    !rodPanelAvatarInput ||
    !rodPanelItems ||
    !rodPanelSkills ||
    !rodPanelDetail ||
    !rodPanelDetailTitle ||
    !rodPanelDetailText ||
    !deviceStatus ||
    !deviceUrlInput ||
    !playerIdInput ||
    !cloudDeviceIdInput ||
    !deviceConnectButton ||
    !deviceSimulateButton ||
    !hudBagRewardButton ||
    !hudNewEntryButton ||
    !hudAddFishButton ||
    !deviceIdMetric ||
    !deviceSyncMetric ||
    !deviceEventText ||
    !deviceProtocolText
  ) {
    window.__fishermanBootMarker = "init-aborted-missing-dom";
    return;
  }
  window.__fishermanBootMarker = "init-dom-ready";

  if (isMobileLikeViewport) {
    document.body.classList.add("is-mobile-app");
  }
  document.querySelector(".app-shell")?.appendChild(dragGhost);
  const isStandaloneApp =
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  document.body.classList.toggle("is-standalone-app", isStandaloneApp);

  const safeAreaProbe = document.createElement("div");
  safeAreaProbe.setAttribute("aria-hidden", "true");
  safeAreaProbe.style.position = "fixed";
  safeAreaProbe.style.inset = "0";
  safeAreaProbe.style.width = "0";
  safeAreaProbe.style.height = "0";
  safeAreaProbe.style.visibility = "hidden";
  safeAreaProbe.style.pointerEvents = "none";
  safeAreaProbe.style.paddingTop = "env(safe-area-inset-top, 0px)";
  safeAreaProbe.style.paddingBottom = "env(safe-area-inset-bottom, 0px)";
  document.body.appendChild(safeAreaProbe);

  const getSafeAreaInset = (property) => Number.parseFloat(getComputedStyle(safeAreaProbe)[property]) || 0;

  const allFishAssets = [...new Map(ENCYCLOPEDIA_ASSETS.map((asset) => [getFishNameFromAsset(asset.src), asset])).values()];
  const fishAssetByName = new Map(allFishAssets.map((asset) => [getFishNameFromAsset(asset.src), asset]));
  const fishIndexByName = new Map(allFishAssets.map((asset, index) => [getFishNameFromAsset(asset.src), index]));
  const encyclopediaEntries = allFishAssets.map((asset, index) => ({
    ...getFishDataForAsset(asset, index),
    assetName: getFishNameFromAsset(asset.src),
  }));
  const fishDetailByName = new Map(encyclopediaEntries.map((entry) => [entry.assetName, entry]));
  const hardwareCatchPool = [...allFishAssets];
  void preloadPixelImages([
    "./ui-assets/encyclopedia/encyclopedia-background.png",
    "./ui-assets/map/map-overlay.png",
    TEXT_DIALOG_ASSETS.down.src,
    TEXT_DIALOG_ASSETS.up.src,
    TEXT_DIALOG_ASSETS.left.src,
    TEXT_DIALOG_ASSETS.right.src,
    ...Object.values(FISH_EXPRESSION_BY_MOOD),
    ...encyclopediaEntries.map((entry) => entry.localImage),
  ]);

  const initialPondCount = parseFishCount(pondValue.textContent ?? "");
  const [, initialCapacityText = "8"] = (pondValue.textContent ?? "").split("/");
  const initialPondCapacity = Number(initialCapacityText.trim()) || 8;
  const initialCoinCount = parseNumericText(coinValue.textContent);

  const normalizeFishAssetName = (assetName) => {
    if (!assetName) {
      return getFishNameFromAsset(FISH_ASSETS[0].src);
    }
    return fishAssetByName.has(assetName) ? assetName : getFishNameFromAsset(FISH_ASSETS[0].src);
  };

  const normalizeProgress = (level, experience) => {
    let nextLevel = clamp(Math.floor(level) || 1, 1, MAX_ROD_LEVEL);
    let nextExperience = Math.max(0, Math.floor(experience) || 0);

    while (nextLevel < MAX_ROD_LEVEL && nextExperience >= getExperienceGoalForLevel(nextLevel)) {
      nextExperience -= getExperienceGoalForLevel(nextLevel);
      nextLevel += 1;
    }

    if (nextLevel >= MAX_ROD_LEVEL) {
      nextLevel = MAX_ROD_LEVEL;
      nextExperience = 0;
    }

    return { level: nextLevel, experience: nextExperience };
  };

  const createDefaultPlayerState = () => {
    const pondFish = Array.from({ length: initialPondCount }, (_, index) => ({
      id: createId("pond"),
      assetName: getFishNameFromAsset(FISH_ASSETS[index % FISH_ASSETS.length].src),
    }));
    const bagInventory = {};

    FISH_ASSETS.slice(0, 8).forEach((asset, index) => {
      if (index >= initialPondCount) {
        bagInventory[getFishNameFromAsset(asset.src)] = 1 + (index % 2);
      }
    });

    const collectedFish = [...new Set([...pondFish.map((fish) => fish.assetName), ...Object.keys(bagInventory)])];
    const progress = normalizeProgress(1, 20);

    const rodStage = getRodStageForLevel(progress.level);

    return {
      coins: initialCoinCount,
      level: progress.level,
      experience: progress.experience,
      pondCapacity: initialPondCapacity,
      bagInventory,
      pondFish,
      collectedFish,
      processedCatchIds: [],
      lastCatch: null,
      driftBottleNotes: [],
      seaBottleCount: 0,
      emptyBottleCount: 0,
    };
  };

  const sanitizePlayerState = (rawState) => {
    const fallback = createDefaultPlayerState();
    const source = rawState && typeof rawState === "object" ? rawState : fallback;
    const pondCapacity = Math.max(1, Math.floor(Number(source.pondCapacity) || fallback.pondCapacity));
    const bagInventory = {};

    Object.entries(source.bagInventory ?? {}).forEach(([assetName, count]) => {
      const safeName = normalizeFishAssetName(assetName);
      const safeCount = Math.max(0, Math.floor(Number(count) || 0));
      if (safeCount > 0) {
        bagInventory[safeName] = (bagInventory[safeName] ?? 0) + safeCount;
      }
    });

    const pondFish = Array.isArray(source.pondFish)
      ? source.pondFish
          .map((fish, index) => ({
            id: typeof fish?.id === "string" && fish.id ? fish.id : createId(`pond${index}`),
            assetName: normalizeFishAssetName(fish?.assetName),
          }))
          .slice(0, pondCapacity)
      : fallback.pondFish;

    const progress = normalizeProgress(source.level, source.experience);
    const collectedFish = new Set(
      Array.isArray(source.collectedFish) ? source.collectedFish.map((assetName) => normalizeFishAssetName(assetName)) : []
    );

    pondFish.forEach((fish) => collectedFish.add(fish.assetName));
    Object.keys(bagInventory).forEach((assetName) => collectedFish.add(assetName));

    const processedCatchIds = Array.isArray(source.processedCatchIds)
      ? source.processedCatchIds.filter((value) => typeof value === "string").slice(-80)
      : [];

    return {
      coins: Math.max(0, Math.floor(Number(source.coins) || fallback.coins)),
      level: progress.level,
      experience: progress.experience,
      pondCapacity,
      bagInventory,
      pondFish,
      collectedFish: [...collectedFish],
      processedCatchIds,
      lastCatch: source.lastCatch && typeof source.lastCatch === "object" ? source.lastCatch : null,
      driftBottleNotes: Array.isArray(source.driftBottleNotes)
        ? source.driftBottleNotes
            .filter((item) => item && typeof item === "object")
            .map((item) => ({
              bottleId: String(item.bottleId || ""),
              content: String(item.content || ""),
              caughtAt: String(item.caughtAt || ""),
              authorAlias: String(item.authorAlias || "匿名钓手"),
              createdBy: String(item.createdBy || ""),
              seaOwnerId: String(item.seaOwnerId || ""),
            }))
        : [],
      seaBottleCount: Math.max(0, Math.floor(Number(source.seaBottleCount) || 0)),
      emptyBottleCount: Math.max(0, Math.floor(Number(source.emptyBottleCount) || 0)),
    };
  };

  const storedPlayerState = safeParseJson(safeStorageGet(PLAYER_STATE_STORAGE_KEY), null);
  const playerState = sanitizePlayerState(storedPlayerState);
  const collectedFish = new Set(playerState.collectedFish);
  const processedCatchIds = new Set(playerState.processedCatchIds);
  const initialRodStage = getRodStageForLevel(playerState.level);
  const rodPanelData = {
      profile: {
        name: "烧火棍",
      status: "海风收藏家 / 今日状态稳定",
      rodName: initialRodStage.rodName,
      rodLevel: initialRodStage.rodLabel,
      rodAsset: initialRodStage.rodAsset,
      avatar: "./ui-assets/profile/cards/profile-card-avatar-pixel.svg",
    },
    items: [
      { id: "bobber", name: "罗盘鱼饵", icon: "./ui-assets/items/item-bobber.png", detail: "能在水面稳定漂浮，适合观察鱼讯与轻口试探。" },
      { id: "glow", name: "极光鱼饵", icon: "./ui-assets/items/item-glow-bait.png", detail: "发出柔和亮光，夜间更容易吸引靠近水面的鱼群。" },
      { id: "linebox", name: "木牌猫鱼饵", icon: "./ui-assets/items/item-line-box.png", detail: "用于测试稀有鱼偏好，抛投后会留下短暂诱鱼尾迹。" },
      { id: "thermos", name: "荷叶浮漂", icon: "./ui-assets/items/item-thermos.png", detail: "落水后像叶片一样漂在表层，适合慢节奏等口。" },
    ],
    skills: [
      { id: "spinach", name: "蔬菜罐头", level: "Lv.2", icon: "./ui-assets/items/item-spinach-can.png", detail: "提升杂草区的稳定命中率，短杆抖动会更平顺。" },
      { id: "hook", name: "金钩钩", level: "Lv.1", icon: "./ui-assets/items/item-gold-hook.png", detail: "增加抛竿力度与钩住瞬间的容错，适合新手起步。" },
      { id: "manual", name: "预言家手册", level: "Lv.3", icon: "./ui-assets/items/item-prophet-manual.png", detail: "可以提前感知鱼群活跃时段，帮助规划最佳下竿时间。" },
    ],
  };
  const fishStates = [];
  const foodItems = [];
  const driftBottleFloatState = {
    x: 24,
    y: 132,
    vx: 1,
    vy: 0,
    size: DRIFT_BOTTLE_SIZE,
    targetX: 24,
    targetY: 132,
    cruiseSpeed: 11,
    targetSpeed: 11,
    targetThreshold: 12,
    speed: 11,
    wanderSeed: Math.random() * Math.PI * 2,
    bobOffset: Math.random() * Math.PI * 2,
  };
  let fishLayerBounds = fishLayer.getBoundingClientRect();
  activeFishLayerBounds = fishLayerBounds;
  const holdRing = document.createElement("span");
  holdRing.className = "fish-hold-ring";
  fishLayer.appendChild(holdRing);
  const ROD_PANEL_DETAIL_GAP = 2;

  let longPress = null;
  let selectedFish = null;
  let encyclopediaPage = 0;
  let bagPage = 0;
  let driftBottlePage = 0;
  let driftBottleTab = "throw";
  let activeDrag = null;
  let deviceBridge = null;
  let driftBottleService = null;
  let supabasePlayerService = null;
  const newEntryQueue = [];
  const catchRewardQueue = [];
  let catchRewardTimer = null;
  let catchRewardAnimating = false;
  let catchRewardAwaitingConfirm = false;
  let activeCatchRewardEntry = null;

  const resolveFishAsset = (assetName) => fishAssetByName.get(normalizeFishAssetName(assetName)) ?? allFishAssets[0];
  const resolveFishDetail = (assetName) =>
    fishDetailByName.get(normalizeFishAssetName(assetName)) ??
    getFishDataForAsset(resolveFishAsset(assetName), fishIndexByName.get(normalizeFishAssetName(assetName)) ?? 0);
  const syncRodProfileToLevel = () => {
    const rodStage = getRodStageForLevel(playerState.level);
    rodPanelData.profile.rodName = rodStage.rodName;
    rodPanelData.profile.rodLevel = rodStage.rodLabel;
    rodPanelData.profile.rodAsset = rodStage.rodAsset;
    return rodStage;
  };

  const persistPlayerState = () => {
    playerState.collectedFish = [...collectedFish];
    playerState.processedCatchIds = [...processedCatchIds].slice(-80);
    safeStorageSet(PLAYER_STATE_STORAGE_KEY, JSON.stringify(playerState));
  };

  const getBagCount = (assetName) => playerState.bagInventory[assetName] ?? 0;
  const setBagCount = (assetName, count) => {
    if (count <= 0) {
      delete playerState.bagInventory[assetName];
      return;
    }
    playerState.bagInventory[assetName] = count;
  };

  const markFishCollected = (assetName) => {
    const safeName = normalizeFishAssetName(assetName);
    const isNewCollection = !collectedFish.has(safeName);
    collectedFish.add(safeName);
    playerState.collectedFish = [...collectedFish];
    return isNewCollection;
  };

  const rememberProcessedCatchId = (requestId) => {
    if (!requestId) {
      return;
    }
    processedCatchIds.add(requestId);
    if (processedCatchIds.size > 80) {
      const values = [...processedCatchIds];
      processedCatchIds.clear();
      values.slice(-80).forEach((value) => processedCatchIds.add(value));
    }
    playerState.processedCatchIds = [...processedCatchIds];
  };

  const setDetailText = (selector, text) => {
    const element = detailModal.querySelector(selector);
    if (element) {
      element.textContent = text;
    }
  };

  const renderHud = () => {
    const experienceGoal = getExperienceGoalForLevel(playerState.level);
    const isMaxLevel = playerState.level >= MAX_ROD_LEVEL || experienceGoal <= 0;
    const progress = isMaxLevel ? 1 : clamp(playerState.experience / experienceGoal, 0, 1);
    coinValue.textContent = `${playerState.coins}`;
    pondValue.textContent = `${playerState.pondFish.length}/${playerState.pondCapacity}`;
    levelValue.textContent = `Lv.${playerState.level}`;
    expValue.textContent = isMaxLevel ? "MAX" : `${playerState.experience}/${experienceGoal}`;
    progressFill.style.width = `${Math.round(progress * 100)}%`;
  };

  const isDriftBottleOpen = () => driftBottleModal.classList.contains("is-open");

  const formatBottleTime = (timestamp) => {
    if (!timestamp) {
      return "刚刚";
    }
    try {
      return new Intl.DateTimeFormat("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(timestamp));
    } catch (_error) {
      return "刚刚";
    }
  };

  const setDriftBottleStatus = (text) => {
    driftBottleStatus.textContent = text;
  };

  const renderDriftBottleBadge = () => {
    const count = clamp(playerState.seaBottleCount, 0, DRIFT_BOTTLE_FLOATING_LIMIT);
    driftBottleBadge.textContent = `${count}`;
  };

  const setDriftBottleTab = (nextTab) => {
    driftBottleTab = nextTab === "caught" ? "caught" : "throw";
    driftBottleTabs.forEach((button) => {
      const isActive = button.dataset.tab === driftBottleTab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    driftBottleViews.forEach((view) => {
      view.classList.toggle("is-active", view.dataset.view === driftBottleTab);
    });
  };

  const renderDriftBottleNotes = () => {
    const notes = [...playerState.driftBottleNotes].sort((a, b) => String(b.caughtAt).localeCompare(String(a.caughtAt)));
    driftBottleNotesTotal.textContent = `${notes.length} 封`;
    const totalPages = Math.max(1, Math.ceil(notes.length / DRIFT_BOTTLE_PAGE_SIZE));
    driftBottlePage = clamp(driftBottlePage, 0, totalPages - 1);
    const start = driftBottlePage * DRIFT_BOTTLE_PAGE_SIZE;
    const pageNotes = notes.slice(start, start + DRIFT_BOTTLE_PAGE_SIZE);
    driftBottlePageIndicator.textContent = `${driftBottlePage + 1}/${totalPages}`;
    driftBottlePrevPage.disabled = driftBottlePage === 0;
    driftBottleNextPage.disabled = driftBottlePage >= totalPages - 1;

    if (!notes.length) {
      driftBottleList.innerHTML = `
        <div class="drift-bottle-note--empty">
          这里还没有钓到的漂流瓶。<br>
          先去海面上钓一个试试吧。
        </div>
      `;
      return;
    }

    driftBottleList.innerHTML = pageNotes
      .map(
        (note) => `
          <article class="drift-bottle-note">
            <div class="drift-bottle-note__meta">
              <span class="drift-bottle-note__author">${note.authorAlias || "匿名钓手"}</span>
              <span>${formatBottleTime(note.caughtAt)}</span>
            </div>
            <div class="drift-bottle-note__content">${note.content}</div>
          </article>
        `
      )
      .join("");
  };

  const createPlayerSnapshot = () => ({
    ...(() => {
      const rodStage = getRodStageForLevel(playerState.level);
      return {
        rodStage: rodStage.stage,
        rodName: rodStage.rodName,
        rodLabel: rodStage.rodLabel,
      };
    })(),
    version: 1,
    coins: playerState.coins,
    level: playerState.level,
    experience: playerState.experience,
    experienceGoal: getExperienceGoalForLevel(playerState.level),
    pondCapacity: playerState.pondCapacity,
    pondFish: playerState.pondFish.map((fish) => ({
      id: fish.id,
      assetName: fish.assetName,
      name_zh: resolveFishDetail(fish.assetName).name_zh,
    })),
    ownedFish: Object.entries(playerState.bagInventory)
      .filter(([, count]) => count > 0)
      .map(([assetName, count]) => ({
        assetName,
        count,
        name_zh: resolveFishDetail(assetName).name_zh,
      })),
    collectedFish: [...collectedFish].map((assetName) => ({
      assetName,
      name_zh: resolveFishDetail(assetName).name_zh,
    })),
    lastCatch: playerState.lastCatch,
    syncedAt: new Date().toISOString(),
  });

  const getLogicalLayerBounds = () => {
    const rect = fishLayer.getBoundingClientRect();
    const stageScale = getStageScaleValue();
    return {
      left: rect.left,
      top: rect.top,
      width: rect.width / stageScale,
      height: rect.height / stageScale,
    };
  };

  const applyDriftBottleTransform = (timeMs) => {
    const facing = driftBottleFloatState.vx >= 0 ? 1 : -1;
    const bob = Math.sin(timeMs / 760 + driftBottleFloatState.bobOffset) * 8;
    const tilt = clamp(driftBottleFloatState.vy * 0.5, -6, 6) + facing * 2;
    driftBottleButton.style.transform = `translate3d(${driftBottleFloatState.x}px, ${driftBottleFloatState.y + bob}px, 0)`;
    driftBottleButton.style.rotate = `${tilt}deg`;
  };

  const resetDriftBottleFloat = (bounds) => {
    const swimBounds = getSwimBounds(driftBottleFloatState, bounds);
    driftBottleFloatState.x = clamp(bounds.width * 0.08, swimBounds.minX, swimBounds.maxX);
    driftBottleFloatState.y = clamp(bounds.height * 0.18, swimBounds.minY, swimBounds.maxY);
    driftBottleFloatState.vx = 1;
    driftBottleFloatState.vy = 0;
    driftBottleFloatState.speed = driftBottleFloatState.cruiseSpeed;
    chooseTarget(driftBottleFloatState, bounds, fishStates);
    applyDriftBottleTransform(performance.now());
  };

  const syncPlayerStateViews = (reason, { skipDeviceSync = false } = {}) => {
    renderHud();
    renderDriftBottleBadge();
    if (isDriftBottleOpen()) {
      renderDriftBottleNotes();
    }
    renderBag();
    renderRodPanel();
    if (isMapOpen()) {
      renderMap();
    }
    if (isEncyclopediaOpen()) {
      renderEncyclopedia();
    }
    persistPlayerState();
    if (!skipDeviceSync) {
      deviceBridge?.notifyStateChanged(reason);
    }
  };

  const appendBagItem = (assetName, count = 1) => {
    const safeName = normalizeFishAssetName(assetName);
    setBagCount(safeName, getBagCount(safeName) + count);
    return markFishCollected(safeName);
  };

  const consumeBagItem = (assetName, count = 1) => {
    const safeName = normalizeFishAssetName(assetName);
    const current = getBagCount(safeName);
    if (current < count) {
      return false;
    }
    setBagCount(safeName, current - count);
    return true;
  };

  const addExperience = (amount) => {
    const safeAmount = Math.max(0, Math.floor(amount) || 0);
    if (!safeAmount || playerState.level >= MAX_ROD_LEVEL) {
      if (playerState.level >= MAX_ROD_LEVEL) {
        playerState.level = MAX_ROD_LEVEL;
        playerState.experience = 0;
      }
      return;
    }

    playerState.experience += safeAmount;
    while (playerState.level < MAX_ROD_LEVEL && playerState.experience >= getExperienceGoalForLevel(playerState.level)) {
      playerState.experience -= getExperienceGoalForLevel(playerState.level);
      playerState.level += 1;
    }

    if (playerState.level >= MAX_ROD_LEVEL) {
      playerState.level = MAX_ROD_LEVEL;
      playerState.experience = 0;
    }
  };

  const addCoins = (amount) => {
    playerState.coins = Math.max(0, playerState.coins + amount);
  };

  const scheduleInventoryWriteBack = () => {
    void supabasePlayerService?.syncInventoryBack().catch(() => {});
  };

  const scheduleProfileWriteBack = () => {
    void supabasePlayerService?.syncProfileBack().catch(() => {});
  };

  const createSupabasePlayerService = () => {
    const state = {
      isRefreshing: false,
      refreshTimer: null,
      lastRefreshAt: 0,
    };
    const getActivePlayerId = () => playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
    const getAssetNameFromFishIndex = (fishIndex) => {
      const safeIndex = Math.floor(Number(fishIndex));
      if (!Number.isFinite(safeIndex) || safeIndex < 0 || safeIndex >= encyclopediaEntries.length) {
        return null;
      }
      return encyclopediaEntries[safeIndex]?.assetName ?? null;
    };
    const createClientId = (prefix) =>
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : createId(prefix);
    const toBottleAlias = (value, fallback = "匿名漂流者") => {
      const normalized = String(value || "").trim().slice(0, 24);
      return normalized || fallback;
    };
    const toBottleContent = (value) => String(value || "").trim().slice(0, 160);

    const fetchCoinBalance = async (playerId) => {
      const rows =
        (await requestSupabaseRest(
          "coin_ledger",
          {
            query: `?select=amount&user_id=eq.${encodeURIComponent(playerId)}`,
          }
        )) || [];

      return rows.reduce((sum, row) => sum + (Number(row?.amount) || 0), 0);
    };

    const fetchProfile = async (playerId) => {
      const rows =
        (await requestSupabaseRest(
          "player_profile",
          {
            query: `?select=user_id,empty_bottles,updated_at&user_id=eq.${encodeURIComponent(playerId)}&limit=1`,
          }
        )) || [];
      return rows[0] || null;
    };

    const upsertProfile = async (playerId, patch) =>
      requestSupabaseRest("player_profile", {
        method: "POST",
        prefer: "resolution=merge-duplicates,return=representation",
        body: {
          user_id: playerId,
          ...patch,
        },
      });

    const fetchInventory = async (playerId) =>
      (await requestSupabaseRest(
        "fish_inventory",
        {
          query: `?select=fish_index,quantity,discovered,updated_at&user_id=eq.${encodeURIComponent(playerId)}`,
        }
      )) || [];

    const replaceInventory = async (playerId) => {
      const currentRows = await fetchInventory(playerId);
      const currentIndexMap = new Map(
        currentRows.map((row) => [Math.floor(Number(row?.fish_index)), row])
      );
      const desiredIndexMap = new Map();

      encyclopediaEntries.forEach((entry, fishIndex) => {
        const quantity = Math.max(0, Math.floor(Number(playerState.bagInventory?.[entry.assetName]) || 0));
        const discovered = collectedFish.has(entry.assetName);
        if (quantity > 0 || discovered) {
          desiredIndexMap.set(fishIndex, {
            user_id: playerId,
            fish_index: fishIndex,
            quantity,
            discovered,
          });
        }
      });

      const rowsToUpsert = [...desiredIndexMap.values()];
      if (rowsToUpsert.length) {
        await requestSupabaseRest("fish_inventory", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          body: rowsToUpsert,
        });
      }

      const indexesToDelete = [...currentIndexMap.keys()].filter((fishIndex) => !desiredIndexMap.has(fishIndex));
      if (indexesToDelete.length) {
        await requestSupabaseRest(
          "fish_inventory",
          {
            method: "DELETE",
            prefer: "return=minimal",
            query:
              `?user_id=eq.${encodeURIComponent(playerId)}` +
              `&fish_index=in.(${indexesToDelete.map((value) => encodeURIComponent(String(value))).join(",")})`,
          }
        );
      }
    };

    const fetchSeaPool = async () =>
      (await requestSupabaseRest(
        "drift_bottles",
        {
          query: "?select=id,sender_id,content,status,created_at&status=eq.active&order=created_at.desc",
        }
      )) || [];

    const fetchPlayerNotes = async (playerId) => {
      const notes =
        (await requestSupabaseRest(
          "player_notes",
          {
            query: `?select=id,bottle_id,content,caught_at&user_id=eq.${encodeURIComponent(playerId)}&order=caught_at.desc&limit=200`,
          }
        )) || [];

      const bottleIds = [...new Set(notes.map((note) => String(note?.bottle_id || "")).filter(Boolean))];
      let senderMap = new Map();

      if (bottleIds.length) {
        const bottleRows =
          (await requestSupabaseRest(
            "drift_bottles",
            {
              query: `?select=id,sender_id&id=in.(${bottleIds.map((id) => encodeURIComponent(id)).join(",")})`,
            }
          )) || [];
        senderMap = new Map(bottleRows.map((row) => [String(row.id), toBottleAlias(row.sender_id)]));
      }

      return notes.map((note) => ({
        bottleId: String(note.bottle_id || ""),
        content: String(note.content || ""),
        caughtAt: String(note.caught_at || ""),
        authorAlias: senderMap.get(String(note.bottle_id || "")) || "匿名漂流者",
        createdBy: senderMap.get(String(note.bottle_id || "")) || "",
        seaOwnerId: "",
      }));
    };

    const syncInventoryIntoState = (inventory) => {
      const nextBagInventory = {};
      const nextCollectedFish = new Set(playerState.pondFish.map((fish) => fish.assetName));

      inventory.forEach((row) => {
        const assetName = getAssetNameFromFishIndex(row?.fish_index);
        if (!assetName) {
          return;
        }
        const quantity = Math.max(0, Math.floor(Number(row?.quantity) || 0));
        if (quantity > 0) {
          nextBagInventory[assetName] = quantity;
        }
        if (row?.discovered || quantity > 0) {
          nextCollectedFish.add(assetName);
        }
      });

      playerState.bagInventory = nextBagInventory;
      playerState.collectedFish = [...nextCollectedFish];
      collectedFish.clear();
      nextCollectedFish.forEach((assetName) => collectedFish.add(assetName));
    };

    const syncDriftBottleIntoState = ({ seaPool, playerNotes }) => {
      playerState.driftBottleNotes = Array.isArray(playerNotes) ? playerNotes : [];
      playerState.seaBottleCount = Array.isArray(seaPool) ? seaPool.length : 0;
    };

    const refreshDriftBottleSnapshot = async ({ silent = false } = {}) => {
      const playerId = getActivePlayerId();
      const [seaPool, playerNotes] = await Promise.all([fetchSeaPool(), fetchPlayerNotes(playerId)]);
      syncDriftBottleIntoState({ seaPool, playerNotes });
      syncPlayerStateViews("supabase_drift_refresh", { skipDeviceSync: true });

      if (!silent) {
        setDriftBottleStatus(
          seaPool.length
            ? `你的海域里现在漂着 ${seaPool.length} 个漂流瓶，可以直接捞一个。`
            : "海面暂时空空的，不过你可以先写一封投出去。"
        );
      }

      return {
        playerId,
        seaPool,
        playerNotes,
      };
    };

    const refreshPlayerSnapshot = async ({ silent = false, force = false } = {}) => {
      if (state.isRefreshing && !force) {
        return null;
      }
      state.isRefreshing = true;
      const playerId = getActivePlayerId();
      try {
        const [coins, profile, inventory, seaPool, playerNotes] = await Promise.all([
          fetchCoinBalance(playerId),
          fetchProfile(playerId),
          fetchInventory(playerId),
          fetchSeaPool(),
          fetchPlayerNotes(playerId),
        ]);

      playerState.coins = Math.max(0, Math.floor(coins) || 0);
      playerState.emptyBottleCount = Math.max(0, Math.floor(Number(profile?.empty_bottles) || 0));
      syncInventoryIntoState(inventory);
      syncDriftBottleIntoState({ seaPool, playerNotes });
        state.lastRefreshAt = Date.now();
        syncPlayerStateViews("supabase_player_refresh", { skipDeviceSync: true });

        if (!silent) {
          setDeviceEvent(
            `已从 Supabase 读取 ${playerId} 的真实数据：金币 ${playerState.coins}，背包 ${Object.keys(playerState.bagInventory).length} 种鱼，图鉴 ${playerState.collectedFish.length} 条，空瓶 ${Number(profile?.empty_bottles) || 0}。`
          );
        }

        return {
          playerId,
          coins: playerState.coins,
          profile,
          inventory,
          seaPool,
          playerNotes,
        };
      } finally {
        state.isRefreshing = false;
      }
    };

    const addCoinsByLedger = async (amount, reason) => {
      const playerId = getActivePlayerId();
      await requestSupabaseRest("coin_ledger", {
        method: "POST",
        prefer: "return=representation",
        body: {
          user_id: playerId,
          amount,
          reason,
        },
      });
      return refreshPlayerSnapshot({ silent: true, force: true });
    };

    const syncInventoryBack = async () => {
      const playerId = getActivePlayerId();
      await replaceInventory(playerId);
      return refreshPlayerSnapshot({ silent: true, force: true });
    };

    const syncProfileBack = async () => {
      const playerId = getActivePlayerId();
      await upsertProfile(playerId, {
        empty_bottles: Math.max(0, Math.floor(Number(playerState.emptyBottleCount) || 0)),
        updated_at: new Date().toISOString(),
      });
      return refreshPlayerSnapshot({ silent: true, force: true });
    };

    const catchDriftBottle = async () => {
      const playerId = getActivePlayerId();
      const seaPool = await fetchSeaPool();
      const targetBottle = seaPool[0];

      if (!targetBottle) {
        return {
          playerId,
          caughtBottle: null,
          ...(await refreshDriftBottleSnapshot({ silent: true })),
        };
      }

      const caughtAt = new Date().toISOString();
      await requestSupabaseRest("drift_bottles", {
        method: "PATCH",
        query: `?id=eq.${encodeURIComponent(String(targetBottle.id))}`,
        prefer: "return=minimal",
        body: {
          status: "caught",
        },
      });

      await requestSupabaseRest("player_notes", {
        method: "POST",
        prefer: "return=representation",
        body: {
          id: createClientId("note"),
          user_id: playerId,
          bottle_id: targetBottle.id,
          content: targetBottle.content,
          caught_at: caughtAt,
        },
      });

      playerState.emptyBottleCount = Math.max(0, playerState.emptyBottleCount + 1);
      await syncProfileBack();

      const snapshot = await refreshDriftBottleSnapshot({ silent: true });
      return {
        ...snapshot,
        caughtBottle: {
          bottleId: String(targetBottle.id || ""),
          content: String(targetBottle.content || ""),
          caughtAt,
          authorAlias: toBottleAlias(targetBottle.sender_id),
          createdBy: toBottleAlias(targetBottle.sender_id),
          seaOwnerId: "",
        },
      };
    };

    const sendDriftBottle = async ({ alias, content }) => {
      const senderId = toBottleAlias(alias, getActivePlayerId());
      const safeContent = toBottleContent(content);

      if (!safeContent) {
        throw new Error("Bottle content is required");
      }

      await requestSupabaseRest("drift_bottles", {
        method: "POST",
        prefer: "return=representation",
        body: {
          id: createClientId("bottle"),
          sender_id: senderId,
          content: safeContent,
          status: "active",
        },
      });

      playerState.emptyBottleCount = Math.max(0, playerState.emptyBottleCount - 1);
      await syncProfileBack();

      return refreshDriftBottleSnapshot({ silent: true });
    };

    const startAutoRefresh = () => {
      if (state.refreshTimer) {
        window.clearInterval(state.refreshTimer);
      }
      state.refreshTimer = window.setInterval(() => {
        if (document.visibilityState === "visible") {
          void refreshPlayerSnapshot({ silent: true }).catch(() => {});
        }
      }, SUPABASE_REFRESH_INTERVAL_MS);
    };

    const stopAutoRefresh = () => {
      if (state.refreshTimer) {
        window.clearInterval(state.refreshTimer);
        state.refreshTimer = null;
      }
    };

    return {
      state,
      refreshPlayerSnapshot,
      refreshDriftBottleSnapshot,
      addCoinsByLedger,
      syncInventoryBack,
      syncProfileBack,
      catchDriftBottle,
      sendDriftBottle,
      startAutoRefresh,
      stopAutoRefresh,
    };
  };

  const rechargeCoinsForTest = async () => {
    try {
      setDeviceEvent("正在把测试充值写入 Supabase coin_ledger ...");
      const payload = await supabasePlayerService.addCoinsByLedger(1000, "App test recharge");
      setDeviceEvent(
        `测试充值 +1000 金币已写入 Supabase。当前 ${payload.playerId} 金币余额：${payload.coins}。`
      );
    } catch (error) {
      setDeviceEvent(`测试充值失败：${error instanceof Error ? error.message : "未知错误"}`);
    }
  };

  const isBagOpen = () => bagDrawer.classList.contains("is-open");
  const isEncyclopediaOpen = () => encyclopediaModal.classList.contains("is-open");
  const isMapOpen = () => mapModal.classList.contains("is-open");
  const isNewEntryOpen = () => newEntryModal.classList.contains("is-open");
  const isRodPanelOpen = () => rodPanel.classList.contains("is-open");

  const resetOverlayState = () => {
    detailModal.classList.remove("is-open");
    detailModal.setAttribute("aria-hidden", "true");
    sellLayer.classList.remove("is-visible");
    sellLayer.setAttribute("aria-hidden", "true");
    mapModal.classList.remove("is-open");
    mapModal.setAttribute("aria-hidden", "true");
    encyclopediaModal.classList.remove("is-open");
    encyclopediaModal.setAttribute("aria-hidden", "true");
    newEntryModal.classList.remove("is-open");
    newEntryModal.setAttribute("aria-hidden", "true");
    catchRewardOverlay.classList.remove("is-active");
    catchRewardOverlay.setAttribute("aria-hidden", "true");
    bagDrawer.classList.remove("is-open");
    bagDrawer.setAttribute("aria-hidden", "true");
    rodPanel.classList.remove("is-open");
    rodPanel.setAttribute("aria-hidden", "true");
    fishingRodButton.classList.remove("is-extended");
    hideRodPanelDetail();
    homeScreen.classList.remove("is-map-open", "is-encyclopedia-open");
    fishLayer.classList.remove("is-bag-mode");
  };

  const showNextNewEntry = () => {
    if (isNewEntryOpen() || !newEntryQueue.length) {
      return;
    }

    const entry = newEntryQueue.shift();
    newEntryFish.src = entry.localImage;
    newEntryFish.alt = entry.name_zh;
    newEntryFish.style.setProperty("--new-entry-rotation", `${entry.baseRotation}deg`);
    newEntryName.textContent = entry.name_zh;
    newEntryModal.classList.add("is-open");
    newEntryModal.setAttribute("aria-hidden", "false");
    if (catchRewardOverlay.classList.contains("is-active")) {
      if (activeCatchRewardEntry) {
        catchRewardQueue.unshift(activeCatchRewardEntry);
        activeCatchRewardEntry = null;
      }
      catchRewardOverlay.classList.remove("is-active");
      catchRewardOverlay.classList.remove("is-flight");
      catchRewardOverlay.setAttribute("aria-hidden", "true");
      catchRewardAnimating = false;
      if (catchRewardTimer) {
        window.clearTimeout(catchRewardTimer);
        catchRewardTimer = null;
      }
      catchRewardAwaitingConfirm = false;
    }
  };

  const resolveCatchRewardTargetOffset = () => {
    const target = bagButton.querySelector("img") ?? bagButton;
    const fishRect = catchRewardFish.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    return {
      x: targetRect.left + targetRect.width / 2 - (fishRect.left + fishRect.width / 2),
      y: targetRect.top + targetRect.height / 2 - (fishRect.top + fishRect.height / 2),
    };
  };

  const finishCatchRewardAnimation = () => {
    if (catchRewardTimer) {
      window.clearTimeout(catchRewardTimer);
      catchRewardTimer = null;
    }
    catchRewardAnimating = false;
    catchRewardAwaitingConfirm = false;
    catchRewardOverlay.classList.remove("is-active");
    catchRewardOverlay.classList.remove("is-flight");
    catchRewardOverlay.setAttribute("aria-hidden", "true");
    catchRewardFish.src = "";
    catchRewardFish.alt = "";
    catchRewardName.textContent = "";
    catchRewardCount.textContent = "";
    activeCatchRewardEntry = null;
    catchRewardFish.style.removeProperty("--catch-reward-target-x");
    catchRewardFish.style.removeProperty("--catch-reward-target-y");
    catchRewardFish.style.removeProperty("--catch-reward-rotation");
    if (!isNewEntryOpen()) {
      showNextNewEntry();
    }
    window.setTimeout(showNextCatchReward, 40);
  };

  const startCatchRewardFlight = () => {
    if (!catchRewardAnimating || !activeCatchRewardEntry || !catchRewardAwaitingConfirm) {
      return;
    }
    catchRewardAwaitingConfirm = false;
    catchRewardOverlay.classList.add("is-flight");
    catchRewardTimer = window.setTimeout(finishCatchRewardAnimation, 760);
  };

  const confirmCatchRewardFlight = () => {
    if (!catchRewardAnimating || !catchRewardAwaitingConfirm || isNewEntryOpen()) {
      return false;
    }
    startCatchRewardFlight();
    return true;
  };

  function showNextCatchReward() {
    if (catchRewardAnimating || isNewEntryOpen() || newEntryQueue.length || !catchRewardQueue.length) {
      return;
    }

    const entry = catchRewardQueue.shift();
    activeCatchRewardEntry = entry;
    catchRewardAnimating = true;
    catchRewardFish.src = entry.localImage;
    catchRewardFish.alt = entry.name_zh;
    catchRewardName.textContent = entry.name_zh;
    catchRewardCount.textContent = `x${Math.max(1, Math.floor(entry.count) || 1)}`;
    catchRewardFish.style.setProperty("--catch-reward-rotation", `${entry.baseRotation}deg`);
    catchRewardOverlay.setAttribute("aria-hidden", "false");
    catchRewardOverlay.classList.remove("is-flight");
    catchRewardOverlay.classList.remove("is-active");
    void catchRewardOverlay.offsetWidth;
    const targetOffset = resolveCatchRewardTargetOffset();
    catchRewardFish.style.setProperty("--catch-reward-target-x", `${Math.round(targetOffset.x)}px`);
    catchRewardFish.style.setProperty("--catch-reward-target-y", `${Math.round(targetOffset.y)}px`);
    catchRewardOverlay.classList.add("is-active");
    catchRewardAwaitingConfirm = true;
  }

  const queueCatchRewardAnimation = (assetName, count = 1) => {
    const detail = resolveFishDetail(assetName);
    catchRewardQueue.push({
      ...detail,
      count: Math.max(1, Math.floor(count) || 1),
    });
    showNextCatchReward();
  };
  const triggerCatchRewardPreview = (assetName = null, count = 1) => {
    const resolvedAssetName = assetName
      ? normalizeFishAssetName(assetName)
      : getFishNameFromAsset(pickRandom(allFishAssets).src);
    queueCatchRewardAnimation(resolvedAssetName, count);
    return resolvedAssetName;
  };

  const triggerNewEntryPreview = (assetName = null) => {
    const resolvedAssetName = assetName
      ? normalizeFishAssetName(assetName)
      : getFishNameFromAsset(pickRandom(allFishAssets).src);
    queueNewEntryUnlock(resolvedAssetName);
    return resolvedAssetName;
  };

  const addRandomFishToBagForTest = () => {
    const assetName = getFishNameFromAsset(pickRandom(hardwareCatchPool).src);
    const detail = resolveFishDetail(assetName);
    const unlockedNewEntry = appendBagItem(assetName, 1);
    playerState.lastCatch = {
      requestId: createId("hud_test"),
      assetName,
      name_zh: detail.name_zh,
      source: "hud_test_button",
      receivedAt: new Date().toISOString(),
    };
    syncPlayerStateViews("hud_add_fish_test");
    queueCatchRewardAnimation(assetName, 1);
    if (unlockedNewEntry) {
      queueNewEntryUnlock(assetName);
    }
    scheduleInventoryWriteBack();
    return {
      assetName,
      detail,
      unlockedNewEntry,
    };
  };

  const queueNewEntryUnlock = (assetName) => {
    const detail = resolveFishDetail(assetName);
    newEntryQueue.push(detail);
    showNextNewEntry();
  };

  const closeNewEntry = () => {
    newEntryModal.classList.remove("is-open");
    newEntryModal.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      showNextNewEntry();
      showNextCatchReward();
    }, 120);
  };

  const clearRodPanelSelection = () => {
    rodPanel.querySelectorAll(".rod-panel__floating-item, .rod-panel__skill-item").forEach((element) => {
      element.classList.remove("is-active");
    });
  };

  const setRodPanelDetail = (title, detail, trigger = null) => {
    rodPanelDetailTitle.textContent = title;
    rodPanelDetailText.textContent = detail;
    rodPanelDetail.classList.remove("is-above", "is-below");

    if (trigger instanceof Element) {
      const panelRect = rodPanel.getBoundingClientRect();
      const panelScale =
        Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--rod-panel-scale")) || 1;
      const anchor =
        trigger.querySelector(".rod-panel__item-icon, .rod-panel__skill-icon") ??
        trigger.querySelector(".rod-panel__skill-visual") ??
        trigger;
      const triggerRect = anchor.getBoundingClientRect();
      rodPanelDetail.style.left = "0px";
      rodPanelDetail.style.top = "0px";
      rodPanelDetail.classList.add("is-visible");
      rodPanelDetail.setAttribute("aria-hidden", "false");
      const detailRect = rodPanelDetail.getBoundingClientRect();
      const detailWidth = (detailRect.width || 184) / panelScale;
      const detailHeight = (detailRect.height || 112) / panelScale;
      const anchorLeft = (triggerRect.left - panelRect.left) / panelScale;
      const anchorTop = (triggerRect.top - panelRect.top) / panelScale;
      const anchorWidth = triggerRect.width / panelScale;
      const anchorHeight = triggerRect.height / panelScale;
      const panelWidth = panelRect.width / panelScale;
      const centerX = anchorLeft + anchorWidth / 2;
      const placeBelow = anchorTop < detailHeight + 24;
      const left = clamp(centerX - detailWidth / 2, 8, panelWidth - detailWidth - 8);
      const top = placeBelow
        ? anchorTop + anchorHeight + ROD_PANEL_DETAIL_GAP
        : anchorTop - detailHeight - ROD_PANEL_DETAIL_GAP;

      rodPanelDetail.style.left = `${left}px`;
      rodPanelDetail.style.top = `${Math.max(2, top)}px`;
      rodPanelDetail.classList.add(placeBelow ? "is-below" : "is-above");
      return;
    }

    rodPanelDetail.classList.add("is-visible");
    rodPanelDetail.setAttribute("aria-hidden", "false");
  };

  const hideRodPanelDetail = () => {
    rodPanelDetail.classList.remove("is-visible");
    rodPanelDetail.classList.remove("is-above", "is-below");
    rodPanelDetail.setAttribute("aria-hidden", "true");
    clearRodPanelSelection();
  };

  const renderRodPanelItems = () => {
    rodPanelItems.innerHTML = rodPanelData.items
      .map(
        (item) => `
          <button class="rod-panel__floating-item" type="button" data-detail-type="item" data-detail-id="${item.id}" aria-label="${item.name}">
            <span class="rod-panel__item-icon" aria-hidden="true"><img src="${item.icon}" alt=""></span>
            <span class="rod-panel__item-name">${item.name}</span>
          </button>
        `
      )
      .join("");
  };

  const renderRodPanelSkills = () => {
    rodPanelSkills.innerHTML = rodPanelData.skills
      .map(
        (skill) => {
          const numericLevel = Math.max(0, Math.min(5, Number.parseInt(String(skill.level).replace(/[^\d]/g, ""), 10) || 0));
          const levelCells = Array.from({ length: 5 }, (_, index) => `
            <span class="rod-panel__skill-level-cell${index < numericLevel ? " is-filled" : ""}" aria-hidden="true"></span>
          `).join("");

          return `
          <button class="rod-panel__skill-item" type="button" data-detail-type="skill" data-detail-id="${skill.id}" aria-label="${skill.name} ${skill.level}">
            <span class="rod-panel__skill-name">${skill.name}</span>
            <span class="rod-panel__skill-visual">
              <span class="rod-panel__skill-icon" aria-hidden="true"><img src="${skill.icon}" alt=""></span>
              <span class="rod-panel__skill-meter" aria-hidden="true">${levelCells}</span>
            </span>
            <span class="rod-panel__skill-level">${skill.level}</span>
          </button>
        `;
        }
      )
      .join("");
  };

  const renderRodPanel = () => {
    const getPlayerTitleByLevel = (level) => {
      if (level >= 15) {
        return "海域宗师";
      }
      if (level >= 10) {
        return "传奇钓手";
      }
      if (level >= 6) {
        return "资深钓手";
      }
      if (level >= 3) {
        return "进阶钓手";
      }
      return "在线钓手";
    };

    const rodStage = syncRodProfileToLevel();
    rodPanelRodName.textContent = rodPanelData.profile.rodName;
    rodPanelRodLevel.textContent = rodPanelData.profile.rodLevel;
    rodPanelHeroImage.src = rodStage.rodAsset;
    rodPanelIdentityName.textContent = rodPanelData.profile.name;
    rodPanelIdentityStatus.textContent = rodPanelData.profile.status;
    rodPanelIdentityBadge.textContent = getPlayerTitleByLevel(playerState.level);
    rodPanelAvatarImage.src = rodPanelData.profile.avatar;
    renderRodPanelItems();
    renderRodPanelSkills();
    hideRodPanelDetail();
  };

  const openRodPanel = () => {
    if (rodPanelTimer) {
      window.clearTimeout(rodPanelTimer);
      rodPanelTimer = null;
    }
    closeFishDetail();
    closeMap();
    closeEncyclopedia();
    closeBag();
    hideSellLayer();
    cancelLongPress();
    fishingRodButton.classList.add("is-extended");
    renderRodPanel();
    rodPanel.classList.add("is-open");
    rodPanel.setAttribute("aria-hidden", "false");
  };

  let rodPanelTimer = null;
  const DESIGN_WIDTH = 402;
  const DESIGN_HEIGHT = 875;

  const toggleRodPanel = () => {
    if (isRodPanelOpen()) {
      closeRodPanel();
      return;
    }
    openRodPanel();
  };

  const resetRodPose = () => {
    if (rodPanelTimer) {
      window.clearTimeout(rodPanelTimer);
      rodPanelTimer = null;
    }
    fishingRodButton.classList.remove("is-extended");
  };

  const closeRodPanel = () => {
    rodPanel.classList.remove("is-open");
    rodPanel.setAttribute("aria-hidden", "true");
    hideRodPanelDetail();
    resetRodPose();
  };

  const updateRodPanelSelection = (type, id) => {
    rodPanel.querySelectorAll(".rod-panel__floating-item, .rod-panel__skill-item").forEach((element) => {
      const isMatch = element.dataset.detailType === type && element.dataset.detailId === id;
      element.classList.toggle("is-active", isMatch);
    });
  };

  const getRodPanelDetailTrigger = (target) => {
    if (!(target instanceof Element)) {
      return null;
    }
    return target.closest("[data-detail-type][data-detail-id]");
  };

  const isInsideRodPanelDetailCard = (target) => {
    if (!(target instanceof Element)) {
      return false;
    }
    return Boolean(target.closest(".rod-panel__detail-card"));
  };

  const handleRodPanelDetailClick = (event) => {
    const trigger = getRodPanelDetailTrigger(event.target);
    if (!trigger) {
      if (!isInsideRodPanelDetailCard(event.target)) {
        hideRodPanelDetail();
      }
      return;
    }

    const { detailType, detailId } = trigger.dataset;
    const source = detailType === "skill" ? rodPanelData.skills : rodPanelData.items;
    const detail = source.find((entry) => entry.id === detailId);
    if (!detail) {
      return;
    }

    const isSameSelection =
      trigger.classList.contains("is-active") && rodPanelDetail.classList.contains("is-visible");
    if (isSameSelection) {
      hideRodPanelDetail();
      return;
    }

    updateRodPanelSelection(detailType, detailId);
    if (detailType === "skill") {
      setRodPanelDetail(`${detail.name} ${detail.level}`, detail.detail, trigger);
      return;
    }
    setRodPanelDetail(detail.name, detail.detail, trigger);
  };

  const handleRodPanelDetailDismiss = (event) => {
    if (!rodPanelDetail.classList.contains("is-visible")) {
      return;
    }

    if (getRodPanelDetailTrigger(event.target) || isInsideRodPanelDetailCard(event.target)) {
      return;
    }

    hideRodPanelDetail();
  };

  const getSwimBounds = (state, bounds) => {
    const fishWidth = state.size;
    const fishHeight = state.size;
    const sidePadding = 10;
    const topPadding = 8;
    const bottomPadding = 62;

    return {
      fishWidth,
      fishHeight,
      minX: sidePadding,
      minY: topPadding,
      maxX: Math.max(sidePadding, bounds.width - fishWidth - sidePadding),
      maxY: Math.max(topPadding, bounds.height - fishHeight - bottomPadding),
    };
  };

  const chooseTarget = (state, bounds, allStates = []) => {
    const swimBounds = getSwimBounds(state, bounds);
    let targetX = state.x;
    let targetY = state.y;
    let bestDistance = 0;

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidateX = randomBetween(swimBounds.minX, swimBounds.maxX);
      const candidateY = randomBetween(swimBounds.minY, swimBounds.maxY);
      const distance = Math.hypot(candidateX - state.x, candidateY - state.y);
      const crowding = allStates.some((other) => {
        if (other === state) {
          return false;
        }
        return Math.hypot(candidateX - other.targetX, candidateY - other.targetY) < 76;
      });

      if (distance > bestDistance && (!crowding || attempt > 4)) {
        targetX = candidateX;
        targetY = candidateY;
        bestDistance = distance;
      }

      if (distance > 120 && !crowding) {
        break;
      }
    }

    state.targetX = targetX;
    state.targetY = targetY;
    state.initialTargetDistance = Math.max(1, Math.hypot(targetX - state.x, targetY - state.y));
    state.cruiseSpeed = randomBetween(12, 22);
    state.targetSpeed = state.cruiseSpeed;
    state.targetThreshold = randomBetween(8, 16);
  };

  const updateMoodPlacement = (state, visualY) => {
    state.visualY = visualY;
    const dialogMode = state.moodDialogMode ?? "expressionOnly";
    const placementInfo = resolveMoodPlacement(state, fishLayerBounds, getDialogueBoxMap({ mode: dialogMode }));
    const previousPlacement = state.moodPlacement;
    state.moodPlacement = placementInfo.placement;
    state.moodBubbleWidth = placementInfo.logicalWidth;
    state.moodBubbleHeight = placementInfo.logicalHeight;

    if (!state.moodElement.classList.contains("is-visible")) {
      return;
    }

    if (state.moodPlacementLocked) {
      return;
    }

    if (previousPlacement === placementInfo.placement) {
      return;
    }

    setMoodElementPlacement(state.moodElement, placementInfo.placement, dialogMode === "text");

    if (dialogMode === "text") {
      const layout = TEXT_DIALOG_ASSETS[placementInfo.placement];
      applyTextDialogLayout(state.moodElement, layout);
      const bubble = state.moodElement.querySelector(".fish__mood-bubble");
      const background = state.moodElement.querySelector(".fish__mood-bubble-bg");
      if (bubble) {
        bubble.className = `fish__mood-bubble fish__mood-bubble--tail-${placementInfo.placement}`;
      }
      if (background && background.getAttribute("src") !== layout.src) {
        background.setAttribute("src", layout.src);
      }
    }
  };

  const applyTransform = (state, timeMs) => {
    const facing = state.vx >= 0 ? 1 : -1;
    const bob = Math.sin(timeMs / 550 + state.bobOffset) * 4;
    const visualY = state.y + bob + state.pokeOffsetY;
    const totalRotation = state.baseRotation + state.currentRotationOffset + state.pokeRotation;
    state.element.style.transform = `translate3d(${state.x + state.pokeOffsetX}px, ${visualY}px, 0)`;
    state.bodyElement.style.transform = `rotate(${totalRotation}deg) scaleX(${facing})`;
    updateMoodPlacement(state, visualY);
  };

  const updateRotation = (state, distance, delta) => {
    if (state.angleType !== "tilted" || state.pauseTime > 0) {
      state.targetRotationOffset = 0;
    } else {
      const maxTiltDegrees = state.burstTime > 0 ? BURST_TILT_DEGREES : NORMAL_TILT_DEGREES;
      const resetDistance = Math.max(1, state.initialTargetDistance * ARRIVAL_ROTATION_RESET_RATIO);
      const arrivalEase = clamp(distance / resetDistance, 0, 1);
      const facing = state.vx >= 0 ? 1 : -1;
      const speedTilt = -clamp(state.vy / MAX_TILT_SPEED, -1, 1) * maxTiltDegrees * facing;
      state.targetRotationOffset = speedTilt * arrivalEase;
    }

    const follow = Math.min(1, delta * ROTATION_FOLLOW_RATE);
    state.currentRotationOffset += (state.targetRotationOffset - state.currentRotationOffset) * follow;
  };

  const createFishState = (pondFishRecord, index) => {
    const asset = resolveFishAsset(pondFishRecord.assetName);
    const assetIndex = fishIndexByName.get(pondFishRecord.assetName) ?? index;
    const element = createFish(asset, index);
    const state = {
      pondFishId: pondFishRecord.id,
      asset,
      assetName: pondFishRecord.assetName,
      detail: resolveFishDetail(pondFishRecord.assetName),
      element,
      bodyElement: element.querySelector(".fish__body"),
      moodElement: element.querySelector(".fish__mood"),
      size: getFishRenderSize(assetIndex),
      personalityTag: getFishPersonalityTag(pondFishRecord.assetName),
      moodBubbleWidth: TEXT_DIALOG_ASSETS.down.width,
      moodBubbleHeight: TEXT_DIALOG_ASSETS.down.height,
      moodPlacement: "down",
      moodPlacementLocked: false,
      moodDialogMode: "expressionOnly",
      visualY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angleType: asset.angleType,
      baseRotation: asset.angleType === "tilted" ? FISH_BASE_ROTATION : 0,
      currentRotationOffset: 0,
      targetRotationOffset: 0,
      drift: Math.random() * Math.PI * 2,
      bobOffset: Math.random() * Math.PI * 2,
      targetX: 0,
      targetY: 0,
      initialTargetDistance: 1,
      cruiseSpeed: randomBetween(12, 22),
      speed: randomBetween(12, 22),
      targetSpeed: randomBetween(12, 22),
      burstTime: 0,
      burstCooldown: randomBetween(3, 9),
      burstIntensity: 1,
      pauseTime: 0,
      targetThreshold: randomBetween(8, 16),
      wanderSeed: Math.random() * Math.PI * 2,
      mood: randomBetween(45, 82),
      hunger: randomBetween(20, 70),
      annoyance: 0,
      pokeOffsetX: 0,
      pokeOffsetY: 0,
      pokeRotation: 0,
      pokeTime: 0,
      lastClickedAt: 0,
      lastHandledFishClickAt: 0,
      lastRepeatedClickAt: 0,
      lastFedAt: 0,
      lastLongPressedAt: 0,
      lastSellSelectedAt: 0,
      foodTarget: null,
      moodCooldown: 12 + Math.random() * 16,
      moodDuration: 0,
      lastDialogId: "",
      lastDialogType: "",
      lastDialogText: "",
      lastDialogAt: 0,
      recentDialogIds: [],
      recentDialogTypes: [],
      dialogSilenceUntil: 0,
    };

    return state;
  };

  const randomizeFish = (state, bounds, index) => {
    const swimBounds = getSwimBounds(state, bounds);
    const rowProgress = (index + 0.5) / Math.max(1, fishStates.length);
    state.x = randomBetween(swimBounds.minX, swimBounds.maxX);
    state.y = clamp(
      swimBounds.minY + rowProgress * (swimBounds.maxY - swimBounds.minY) + randomBetween(-48, 48),
      swimBounds.minY,
      swimBounds.maxY
    );
    state.vx = Math.random() > 0.5 ? 1 : -1;
    state.vy = 0;
    state.currentRotationOffset = 0;
    state.targetRotationOffset = 0;
    state.pauseTime = randomBetween(0.2, 1.2);
    chooseTarget(state, bounds, fishStates);
  };

  const removeFood = (food) => {
    food.element.remove();
    const index = foodItems.indexOf(food);
    if (index >= 0) {
      foodItems.splice(index, 1);
    }
    fishStates.forEach((state) => {
      if (state.foodTarget === food) {
        state.foodTarget = null;
      }
    });
  };

  const assignFoodTargetToFish = (state, food, { announce = false } = {}) => {
    state.foodTarget = food;
    state.targetX = food.x;
    state.targetY = food.y;
    state.initialTargetDistance = Math.max(1, Math.hypot(food.x - state.x, food.y - state.y));
    state.pauseTime = 0;
    state.targetSpeed = Math.max(state.targetSpeed, state.cruiseSpeed * 1.35);
    state.speed = Math.max(state.speed, state.cruiseSpeed * 1.25);
    state.targetThreshold = Math.max(10, state.targetThreshold);
    if (announce) {
      state.dialogSilenceUntil = 0;
      showFishDialogue(state, fishStates, "nearFood", { force: true });
    }
  };

  const assignFoodTarget = (food) => {
    const interestedFish = fishStates
      .filter((state) => !state.foodTarget)
      .sort((a, b) => {
        const scoreA = a.hunger * 1.5 + (100 - a.mood) - Math.hypot(food.x - a.x, food.y - a.y) * 0.18;
        const scoreB = b.hunger * 1.5 + (100 - b.mood) - Math.hypot(food.x - b.x, food.y - b.y) * 0.18;
        return scoreB - scoreA;
      });

    const primaryFish = interestedFish[0] ?? fishStates[0];
    if (!primaryFish) {
      return;
    }

    assignFoodTargetToFish(primaryFish, food, { announce: true });

    const helperFish = interestedFish.find((state) => state !== primaryFish && Math.random() < 0.35);
    if (helperFish) {
      assignFoodTargetToFish(helperFish, food, { announce: false });
    }
  };

  const createFood = (x, y) => {
    const food = document.createElement("span");
    food.className = "fish-food";
    food.style.left = `${x}px`;
    food.style.top = `${y}px`;
    fishLayer.appendChild(food);

    const item = {
      element: food,
      x,
      y,
      life: 5,
    };
    foodItems.push(item);
    assignFoodTarget(item);
  };

  const removeFishVisualState = (state) => {
    if (state.foodTarget) {
      state.foodTarget = null;
    }
    state.element.remove();
    const index = fishStates.indexOf(state);
    if (index >= 0) {
      fishStates.splice(index, 1);
    }
    if (selectedFish === state) {
      selectedFish = null;
    }
  };

  const spawnFishInPond = (pondFishRecord, clientX = null, clientY = null) => {
    const state = createFishState(pondFishRecord, fishStates.length);
    fishLayer.appendChild(state.element);
    fishStates.push(state);
    bindFishInteractions(state);

    if (clientX != null && clientY != null) {
      const bounds = fishLayerBounds;
      const swimBounds = getSwimBounds(state, bounds);
      const stageScale = getStageScaleValue();
      state.x = clamp((clientX - bounds.left) / stageScale - 24, swimBounds.minX, swimBounds.maxX);
      state.y = clamp((clientY - bounds.top) / stageScale - 24, swimBounds.minY, swimBounds.maxY);
      chooseTarget(state, bounds, fishStates);
      applyTransform(state, performance.now());
      return;
    }

    randomizeFish(state, fishLayerBounds, fishStates.length - 1);
    applyTransform(state, performance.now());
  };

  const resetLayout = () => {
    const rootStyle = document.documentElement.style;
    const visualViewport = window.visualViewport;
    const viewportWidth = visualViewport?.width || window.innerWidth || DESIGN_WIDTH;
    const innerViewportHeight = window.innerHeight || visualViewport?.height || DESIGN_HEIGHT;
    const observedViewportHeight = visualViewport ? visualViewport.height + visualViewport.offsetTop : innerViewportHeight;
    const viewportHeight = isMobileLikeViewport
      ? Math.max(innerViewportHeight, observedViewportHeight)
      : visualViewport?.height || innerViewportHeight;
    const physicalSafeBottom = isMobileLikeViewport ? getSafeAreaInset("paddingBottom") : 0;
    const viewportPhysicalHeight = viewportHeight + physicalSafeBottom;
    const scale = isMobileLikeViewport ? viewportWidth / DESIGN_WIDTH : Math.min(viewportWidth / DESIGN_WIDTH, viewportHeight / DESIGN_HEIGHT);
    const physicalSafeTop = Math.max(isMobileLikeViewport ? 54 : 22, getSafeAreaInset("paddingTop"), visualViewport?.offsetTop || 0);
    const sceneOffsetY = isMobileLikeViewport ? physicalSafeTop : 0;
    const logicalHeight = Math.max(1, (viewportHeight - physicalSafeTop) / scale);
    const surfaceWidth = DESIGN_WIDTH * scale;
    const surfaceHeight = viewportPhysicalHeight;
    const safeTop = physicalSafeTop / scale;
    const safeBottom = physicalSafeBottom / scale;
    const screenTopInset = isMobileLikeViewport ? 10 : safeTop + 10;
    const availableSceneHeight = Math.max(1, viewportHeight - sceneOffsetY);
    const sceneBottomFillTop = sceneOffsetY + logicalHeight * scale;
    const viewportHeightDelta = logicalHeight - DESIGN_HEIGHT;
    const viewportExtraHeight = Math.max(0, viewportHeightDelta);
    const viewportDeficitHeight = Math.max(0, -viewportHeightDelta);
    const topUiOffset = isMobileLikeViewport ? clamp(viewportExtraHeight * 0.08, 0, 28) : 0;
    const fishLayerTop = 170 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.16, 0, 48) : 0) - (isMobileLikeViewport ? clamp(viewportDeficitHeight * 0.12, 0, 16) : 0);
    const rodButtonTop = 214 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.1, 0, 34) : 0) - (isMobileLikeViewport ? clamp(viewportDeficitHeight * 0.16, 0, 18) : 0);
    const waterOverlayBottom = 204 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.24, 0, 120) : 0);
    const waterFrontTop = 1176 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.84, 0, 340) : 0);
    const bottomDecorHeight = 265 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.46, 0, 168) : 0);
    const bagBottomOffset = isMobileLikeViewport ? clamp(safeBottom * 0.28, 0, 10) : 0;
    const rodPanelBottomOffset = isMobileLikeViewport ? clamp(safeBottom * 0.42, 0, 14) : 0;
    const rodPanelBodyTop = 150 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.04, 0, 14) : 0);
    const rodPanelBodyBottom = 24 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.08, 0, 26) : 0);
    const rodPanelIdentityMarginTop = 8 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.02, 0, 8) : 0);
    const rodPanelItemsMarginTop = 18 + (isMobileLikeViewport ? clamp(viewportExtraHeight * 0.06, 0, 18) : 0);
    const rodPanelSkillsBottomOffset = isMobileLikeViewport ? clamp(viewportExtraHeight * 0.05, 0, 16) : 0;
    const encyclopediaScale = isMobileLikeViewport ? Math.min(1, (viewportWidth - 16) / 400, (availableSceneHeight - 16) / 449.34) : 1;
    const encyclopediaOffsetX = isMobileLikeViewport ? 20 / encyclopediaScale : 0;
    const encyclopediaOffsetY = isMobileLikeViewport ? (12 + clamp(viewportExtraHeight * 0.04, 0, 12)) / encyclopediaScale : 0;
    const rodPanelBaseScale = isMobileLikeViewport ? Math.min(1, (viewportWidth - 16) / 372, (availableSceneHeight - 16) / 710) : 1;
    const rodPanelScale = isMobileLikeViewport ? Math.min(1, rodPanelBaseScale * (viewportWidth >= 430 ? 0.94 : 0.97)) : 1;

    rootStyle.setProperty("--app-viewport-width", `${viewportWidth}px`);
    rootStyle.setProperty("--app-viewport-height", `${viewportPhysicalHeight}px`);
    rootStyle.setProperty("--app-surface-width", `${surfaceWidth}px`);
    rootStyle.setProperty("--app-surface-height", `${surfaceHeight}px`);
    rootStyle.setProperty("--app-shell-height", `${viewportPhysicalHeight}px`);
    rootStyle.setProperty("--app-logical-height", `${logicalHeight}px`);
    rootStyle.setProperty("--scene-offset-y", `${sceneOffsetY}px`);
    rootStyle.setProperty("--scene-bottom-fill-top", `${sceneBottomFillTop}px`);
    rootStyle.setProperty("--safe-top", `${safeTop}px`);
    rootStyle.setProperty("--safe-bottom", `${safeBottom}px`);
    rootStyle.setProperty("--status-bar-height", `${safeTop}px`);
    rootStyle.setProperty("--screen-top-inset", `${screenTopInset}px`);
    rootStyle.setProperty("--stage-scale", `${scale}`);
    rootStyle.setProperty("--encyclopedia-scale", `${encyclopediaScale}`);
    rootStyle.setProperty("--encyclopedia-offset-x", `${encyclopediaOffsetX}px`);
    rootStyle.setProperty("--encyclopedia-offset-y", `${encyclopediaOffsetY}px`);
    rootStyle.setProperty("--rod-panel-scale", `${rodPanelScale}`);
    rootStyle.setProperty("--viewport-height-delta", `${viewportHeightDelta}px`);
    rootStyle.setProperty("--viewport-extra-height", `${viewportExtraHeight}px`);
    rootStyle.setProperty("--viewport-deficit-height", `${viewportDeficitHeight}px`);
    rootStyle.setProperty("--top-ui-offset-y", `${topUiOffset}px`);
    rootStyle.setProperty("--fish-layer-top", `${fishLayerTop}px`);
    rootStyle.setProperty("--rod-button-top", `${rodButtonTop}px`);
    rootStyle.setProperty("--water-overlay-bottom", `${waterOverlayBottom}px`);
    rootStyle.setProperty("--water-front-top", `${waterFrontTop}px`);
    rootStyle.setProperty("--bottom-decor-height", `${bottomDecorHeight}px`);
    rootStyle.setProperty("--bag-bottom-offset", `${bagBottomOffset}px`);
    rootStyle.setProperty("--rod-panel-bottom-offset", `${rodPanelBottomOffset}px`);
    rootStyle.setProperty("--rod-panel-body-top", `${rodPanelBodyTop}px`);
    rootStyle.setProperty("--rod-panel-body-bottom", `${rodPanelBodyBottom}px`);
    rootStyle.setProperty("--rod-panel-identity-margin-top", `${rodPanelIdentityMarginTop}px`);
    rootStyle.setProperty("--rod-panel-items-margin-top", `${rodPanelItemsMarginTop}px`);
    rootStyle.setProperty("--rod-panel-skills-bottom-offset", `${rodPanelSkillsBottomOffset}px`);
    fishLayerBounds = getLogicalLayerBounds();
    activeFishLayerBounds = fishLayerBounds;
    const bounds = fishLayerBounds;
    fishStates.forEach((state, index) => {
      randomizeFish(state, bounds, index);
      applyTransform(state, 0);
    });
    resetDriftBottleFloat(bounds);
  };

  const getBagItems = () =>
    Object.entries(playerState.bagInventory)
      .filter(([, count]) => count > 0)
      .map(([assetName, count]) => ({
        assetName,
        count,
        asset: resolveFishAsset(assetName),
        detail: resolveFishDetail(assetName),
      }));

  const renderBag = () => {
    const items = getBagItems();
    const totalPages = Math.max(1, Math.ceil(items.length / BAG_PAGE_SIZE));
    bagPage = clamp(bagPage, 0, totalPages - 1);
    const start = bagPage * BAG_PAGE_SIZE;
    const pageItems = items.slice(start, start + BAG_PAGE_SIZE);

    bagSlots.innerHTML = pageItems
      .map((item) => `
        <button class="bag-slot" type="button" data-asset-name="${item.assetName}" aria-label="${item.detail.name_zh}">
          <img class="bag-slot__fish" src="${item.asset.src}" alt="">
          <span class="bag-slot__count">x${item.count}</span>
        </button>
      `)
      .join("");

    bagPrev.disabled = bagPage === 0;
    bagNext.disabled = bagPage >= totalPages - 1;
  };

  const setEncyclopediaInfo = (entry, isCollected) => {
    if (!entry) {
      encyclopediaInfo.textContent = "点击鱼查看详情";
      return;
    }

    if (!isCollected) {
      encyclopediaInfo.innerHTML = `
        <strong>？？？</strong><br>
        这条鱼还没有被收集。<br>
        继续钓鱼来解锁它的资料。
      `;
      return;
    }

    encyclopediaInfo.innerHTML = `
      <strong>${entry.name_zh}</strong> / ${entry.name_en}<br>
      ${entry.description_zh}<br>
      价值：${entry.price} 金　习性：${entry.rarity_zh}
    `;
  };

  const renderEncyclopedia = () => {
    const totalPages = Math.max(1, Math.ceil(encyclopediaEntries.length / ENCYCLOPEDIA_PAGE_SIZE));
    encyclopediaPage = clamp(encyclopediaPage, 0, totalPages - 1);
    const start = encyclopediaPage * ENCYCLOPEDIA_PAGE_SIZE;
    const pageEntries = encyclopediaEntries.slice(start, start + ENCYCLOPEDIA_PAGE_SIZE);

    encyclopediaGrid.innerHTML = pageEntries
      .map((entry, index) => {
        const isCollected = collectedFish.has(entry.assetName);
        const lockedClass = isCollected ? "" : " encyclopedia-entry--locked";
        const label = isCollected ? entry.name_zh : "未收集鱼类";
        return `
          <button class="encyclopedia-entry${lockedClass}" type="button" data-entry-index="${start + index}" aria-label="${label}">
            <img class="encyclopedia-entry__fish" src="${entry.localImage}" alt="">
            ${isCollected ? "" : '<span class="encyclopedia-entry__unknown">?</span>'}
          </button>
        `;
      })
      .join("");

    encyclopediaCount.textContent = `${encyclopediaPage + 1}/${totalPages}`;
    encyclopediaPrev.disabled = encyclopediaPage === 0;
    encyclopediaNext.disabled = encyclopediaPage >= totalPages - 1;
    setEncyclopediaInfo(null);
  };

  const renderMap = () => {
    const currentLocation = MAP_LOCATIONS.find((location) => location.id === CURRENT_MAP_LOCATION_ID) ?? MAP_LOCATIONS[0];
    const locationMap = new Map(MAP_LOCATIONS.map((location) => [location.id, { ...location, fish: [] }]));

    fishStates.forEach((state) => {
      const mapLocation = locationMap.get(state.detail.mapLocationId) ?? locationMap.get(CURRENT_MAP_LOCATION_ID);
      mapLocation?.fish.push(state);
    });

    mapMarkers.innerHTML = [
      `
        <span class="map-marker map-marker--current" style="--marker-x: ${currentLocation.x}%; --marker-y: ${currentLocation.y}%;">
          <span class="map-marker__pin"></span>
        </span>
      `,
      ...[...locationMap.values()]
        .filter((location) => location.fish.length)
        .map((location) => {
          const representativeFish = location.fish[0];
          return `
            <button class="map-marker map-marker--fish" type="button" data-location-id="${location.id}" style="--marker-x: ${location.x}%; --marker-y: ${location.y}%;" aria-label="${location.name}的鱼群">
              <span class="map-marker__pin">
                <img class="map-marker__fish" src="${representativeFish.detail.localImage}" alt="">
              </span>
            </button>
          `;
        }),
    ].join("");

    const nearbyFish = fishStates
      .filter((state) => state.detail.mapLocationId === CURRENT_MAP_LOCATION_ID)
      .map((state) => state.detail.name_zh);

    mapLocationText.textContent = `当前位置：${currentLocation.name}`;
    mapNearbyText.textContent = `附近鱼类：${nearbyFish.length ? [...new Set(nearbyFish)].join("、") : "暂时没有鱼群信号"}。点击鱼群标记查看详情。`;
  };

  const showMapLocationInfo = (locationId) => {
    const location = MAP_LOCATIONS.find((item) => item.id === locationId);
    if (!location) {
      return;
    }

    const fishAtLocation = fishStates.filter((state) => state.detail.mapLocationId === locationId);
    const fishNames = [...new Set(fishAtLocation.map((state) => state.detail.name_zh))];
    mapLocationText.textContent = `位置：${location.name}`;
    mapNearbyText.textContent = fishNames.length
      ? `出现鱼类：${fishNames.join("、")}。信号数量：${fishAtLocation.length}`
      : "这里暂时没有鱼群信号。";
  };

  const scrollMapToCurrentLocation = () => {
    const currentLocation = MAP_LOCATIONS.find((location) => location.id === CURRENT_MAP_LOCATION_ID) ?? MAP_LOCATIONS[0];
    const maxScroll = Math.max(0, mapViewport.scrollWidth - mapViewport.clientWidth);
    const currentCenteredScroll = (currentLocation.x / 100) * mapViewport.scrollWidth - mapViewport.clientWidth / 2;
    const mapCenteredScroll = maxScroll / 2;
    const targetScroll = clamp((currentCenteredScroll + mapCenteredScroll) / 2, 0, maxScroll);
    mapViewport.scrollLeft = targetScroll;
  };

  const openFishDetail = (state) => {
    if (isBagOpen()) {
      return;
    }
    hideSellLayer();
    const icon = detailModal.querySelector(".fish-detail__icon");
    if (icon) {
      icon.src = state.detail.localImage;
      icon.alt = state.detail.name_zh;
      icon.style.transform = `rotate(${state.detail.baseRotation}deg)`;
    }

    setDetailText(".fish-detail__name", state.detail.name_zh);
    setDetailText(".fish-detail__description", state.detail.description_zh);
    setDetailText(".fish-detail__price", `${state.detail.price} 金币`);
    setDetailText(".fish-detail__rarity", state.detail.rarity_zh);
    setDetailText(".fish-detail__location", state.detail.location);
    setDetailText(".fish-detail__time", state.detail.timeWindow);
    detailModal.classList.add("is-open");
    detailModal.setAttribute("aria-hidden", "false");
  };

  const closeFishDetail = () => {
    detailModal.classList.remove("is-open");
    detailModal.setAttribute("aria-hidden", "true");
  };

  const showSellLayer = (state, { showDialogue = true } = {}) => {
    if (isBagOpen()) {
      return;
    }
    selectedFish?.element.classList.remove("is-selected");
    selectedFish = state;
    selectedFish.element.classList.add("is-selected");
    state.lastSellSelectedAt = performance.now();
    sellAmount.textContent = `${state.detail.price}金`;
    sellLayer.classList.add("is-visible");
    sellLayer.setAttribute("aria-hidden", "false");
    if (showDialogue) {
      state.dialogSilenceUntil = 0;
      showFishDialogue(state, fishStates, "selectedForSell", { force: true });
    }
  };

  const hideSellLayer = () => {
    selectedFish?.element.classList.remove("is-selected");
    selectedFish = null;
    sellLayer.classList.remove("is-visible");
    sellLayer.setAttribute("aria-hidden", "true");
  };

  const handleFishClick = (state, timeMs) => {
    if (isBagOpen()) {
      return;
    }
    if (timeMs - state.lastHandledFishClickAt < 120) {
      return;
    }
    state.lastHandledFishClickAt = timeMs;
    const clickedRecently = timeMs - state.lastClickedAt < 900;
    const pokeDirection = Math.random() > 0.5 ? 1 : -1;
    state.lastClickedAt = timeMs;
    if (clickedRecently) {
      state.lastRepeatedClickAt = timeMs;
    }
    state.annoyance = clamp(state.annoyance + (clickedRecently ? 30 : 14), 0, 100);
    state.mood = clamp(state.mood - (clickedRecently ? 10 : 3), 0, 100);
    state.pokeOffsetX = pokeDirection * (clickedRecently ? randomBetween(4, 7) : randomBetween(2, 4));
    state.pokeOffsetY = randomBetween(-2, 2);
    state.pokeRotation = pokeDirection * (clickedRecently ? randomBetween(3, 5) : randomBetween(1.5, 3));
    state.pokeTime = clickedRecently ? 0.32 : 0.2;
    state.dialogSilenceUntil = 0;
    showFishDialogue(state, fishStates, clickedRecently ? "clickedRepeatedly" : "justClicked", { force: true });
    showSellLayer(state, { showDialogue: false });
  };

  const hideHoldRing = () => {
    holdRing.classList.remove("is-visible");
    holdRing.style.setProperty("--hold-progress", "0deg");
  };

  const updateHoldRingPosition = (state) => {
    const size = state.size;
    holdRing.style.left = `${state.x + size + 8}px`;
    holdRing.style.top = `${state.y + 8}px`;
  };

  const cancelLongPress = ({ triggerClick = false } = {}) => {
    if (!longPress) {
      return;
    }

    const press = longPress;
    clearTimeout(press.timer);
    longPress = null;
    hideHoldRing();

    if (triggerClick && !press.completed) {
      handleFishClick(press.state, performance.now());
    }
  };

  const startLongPress = (state) => {
    cancelLongPress();
    updateHoldRingPosition(state);
    hideHoldRing();
    holdRing.style.setProperty("--hold-progress", "0deg");

    longPress = {
      state,
      startedAt: performance.now(),
      completed: false,
      timer: window.setTimeout(() => {
        if (!longPress || longPress.state !== state) {
          return;
        }
        longPress.completed = true;
        hideHoldRing();
        state.lastLongPressedAt = performance.now();
        state.dialogSilenceUntil = 0;
        showFishDialogue(state, fishStates, "longPressed", { force: true });
        openFishDetail(state);
      }, LONG_PRESS_DURATION),
    };
  };

  const removePondFishRecord = (pondFishId) => {
    playerState.pondFish = playerState.pondFish.filter((fish) => fish.id !== pondFishId);
  };

  const addFishToPond = (assetName, clientX, clientY) => {
    if (playerState.pondFish.length >= playerState.pondCapacity) {
      appendBagItem(assetName, 1);
      syncPlayerStateViews("pond_full_restore");
      return false;
    }

    const record = {
      id: createId("pond"),
      assetName: normalizeFishAssetName(assetName),
    };
    playerState.pondFish.push(record);
    markFishCollected(record.assetName);
    spawnFishInPond(record, clientX, clientY);
    syncPlayerStateViews("bag_to_pond");
    scheduleInventoryWriteBack();
    return true;
  };

  const sellSelectedFish = () => {
    if (!selectedFish) {
      return;
    }

    const state = selectedFish;
    addCoins(state.detail.price);
    removePondFishRecord(state.pondFishId);
    removeFishVisualState(state);
    hideSellLayer();
    syncPlayerStateViews("sell_pond_fish");
    scheduleInventoryWriteBack();
  };

  const openBag = () => {
    closeFishDetail();
    closeEncyclopedia();
    closeMap();
    closeDriftBottleModal();
    closeRodPanel();
    hideSellLayer();
    cancelLongPress();
    renderBag();
    bagDrawer.classList.add("is-open");
    fishLayer.classList.add("is-bag-mode");
    bagDrawer.setAttribute("aria-hidden", "false");
  };

  const closeBag = () => {
    cancelDrag();
    bagDrawer.classList.remove("is-open");
    fishLayer.classList.remove("is-bag-mode");
    bagDrawer.setAttribute("aria-hidden", "true");
  };

  function closeMap() {
    mapModal.classList.remove("is-open");
    mapModal.setAttribute("aria-hidden", "true");
    homeScreen.classList.remove("is-map-open");
  }

  const openMap = () => {
    closeFishDetail();
    closeEncyclopedia();
    closeBag();
    closeDriftBottleModal();
    closeRodPanel();
    hideSellLayer();
    cancelLongPress();
    renderMap();
    homeScreen.classList.add("is-map-open");
    mapModal.classList.add("is-open");
    mapModal.setAttribute("aria-hidden", "false");
    window.requestAnimationFrame(scrollMapToCurrentLocation);
  };

  const openEncyclopedia = () => {
    closeFishDetail();
    closeMap();
    closeBag();
    closeDriftBottleModal();
    closeRodPanel();
    hideSellLayer();
    renderEncyclopedia();
    homeScreen.classList.add("is-encyclopedia-open");
    encyclopediaModal.classList.add("is-open");
    encyclopediaModal.setAttribute("aria-hidden", "false");
  };

  const closeEncyclopedia = () => {
    encyclopediaModal.classList.remove("is-open");
    encyclopediaModal.setAttribute("aria-hidden", "true");
    homeScreen.classList.remove("is-encyclopedia-open");
  };

  const closeDriftBottleModal = () => {
    driftBottleModal.classList.remove("is-open");
    driftBottleModal.setAttribute("aria-hidden", "true");
  };

  const moveDrag = (event) => {
    if (!activeDrag) {
      return;
    }
    event.preventDefault();
    document.body.classList.add("is-dragging-fish");
    dragGhost.style.transform = `translate3d(${event.clientX - 29}px, ${event.clientY - 29}px, 0)`;
  };

  const cancelDrag = () => {
    activeDrag = null;
    document.body.classList.remove("is-dragging-fish");
    dragGhost.classList.remove("is-visible");
    dragGhost.innerHTML = "";
    dragGhost.style.transform = "translate3d(-999px, -999px, 0)";
  };

  const startDrag = (dragData, event) => {
    if (dragData.source === "pond" && !isBagOpen()) {
      return;
    }
    activeDrag = dragData;
    document.body.classList.add("is-dragging-fish");
    dragGhost.innerHTML = `<img src="${dragData.asset.src}" alt="">`;
    dragGhost.classList.add("is-visible");
    moveDrag(event);
  };

  const isPointInFishLayer = (event) => {
    const rect = fishLayer.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  };

  const isPointInBag = (event) => {
    const rect = bagDrawer.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  };

  const finishDrag = (event) => {
    if (!activeDrag) {
      return;
    }

    const drag = activeDrag;
    cancelDrag();

    if (drag.source === "bag") {
      if (isPointInFishLayer(event) && consumeBagItem(drag.assetName, 1)) {
        addFishToPond(drag.assetName, event.clientX, event.clientY);
      } else {
        renderBag();
      }
      return;
    }

    if (drag.source === "pond" && isPointInBag(event)) {
      removePondFishRecord(drag.state.pondFishId);
      removeFishVisualState(drag.state);
      appendBagItem(drag.assetName, 1);
      syncPlayerStateViews("pond_to_bag");
      scheduleInventoryWriteBack();
    }
  };

  const bindFishInteractions = (state) => {
    state.element.addEventListener("dragstart", (event) => {
      event.preventDefault();
    });

    state.element.addEventListener("pointerdown", (event) => {
      if (detailModal.classList.contains("is-open")) {
        return;
      }
      event.stopPropagation();
      state.element.setPointerCapture?.(event.pointerId);

      if (isBagOpen()) {
        startDrag(
          {
            asset: state.asset,
            assetName: state.assetName,
            source: "pond",
            state,
            pointerId: event.pointerId,
          },
          event
        );
        return;
      }

      startLongPress(state);
    });

    state.element.addEventListener("pointerup", (event) => {
      event.stopPropagation();
      if (activeDrag) {
        finishDrag(event);
        return;
      }
      cancelLongPress({ triggerClick: true });
    });

    state.element.addEventListener("pointermove", (event) => {
      if (activeDrag) {
        moveDrag(event);
      }
    });

    state.element.addEventListener("pointercancel", (event) => {
      event.stopPropagation();
      cancelLongPress();
      cancelDrag();
    });

    state.element.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (activeDrag || detailModal.classList.contains("is-open") || isBagOpen()) {
        return;
      }
      handleFishClick(state, performance.now());
    });
  };

  const setDeviceEvent = (text) => {
    deviceEventText.textContent = text;
  };

  const updateProtocolPreview = () => {
    const cloudBaseUrl = (deviceUrlInput.value.trim() || DEFAULT_CLOUD_BASE_URL).replace(/\/$/, "");
    const playerId = playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
    const deviceId = cloudDeviceIdInput.value.trim() || DEFAULT_DEVICE_ID;
    const preview = {
      protocolVersion: DEVICE_PROTOCOL_VERSION,
      transport: "Cloud HTTP JSON",
      cloudBaseUrl,
      postEvent: `${cloudBaseUrl}/api/cloud/events`,
      pullSession: `${cloudBaseUrl}/api/cloud/session?playerId=${encodeURIComponent(playerId)}&deviceId=${encodeURIComponent(deviceId)}`,
      deviceOnline: {
        type: "device_online",
        playerId,
        deviceId,
        boardModel: TEST_DEVICE_BOARD,
        firmwareVersion: "0.3.0",
        wifiConnected: true,
        roomId: playerId,
      },
      deviceCatchEvent: {
        type: "device_catch_event",
        playerId,
        deviceId,
        requestId: "catch-001",
        action: "catch_fish",
        trigger: "boot_button",
        pressedAt: new Date().toISOString(),
      },
      mobileBind: {
        type: "mobile_bind",
        playerId,
        deviceId,
        platform: "ios-or-android-web",
      },
      cloudStateSync: {
        type: "cloud_state_sync",
        playerId,
        deviceId,
        reason: "player_state_update",
        appVersion: APP_VERSION,
        playerState: createPlayerSnapshot(),
      },
      cloudCatchResolved: {
        type: "catch_resolved",
        playerId,
        deviceId,
        requestId: "catch-001",
        fish: { assetName: "Red Mullet", name_zh: "红鲻鱼" },
        reward: { exp: 24 },
      },
    };
    deviceProtocolText.textContent = JSON.stringify(preview, null, 2);
  };

  const syncDevicePanel = (state) => {
    deviceStatus.dataset.status = state.status;
    deviceStatus.textContent =
      state.status === "online"
        ? "已连接"
        : state.status === "syncing"
          ? "同步中"
          : state.status === "error"
            ? "连接失败"
            : "未连接";
    deviceIdMetric.textContent = `设备：${state.deviceId ?? "等待绑定"}`;
    deviceSyncMetric.textContent = `最近同步：${state.lastSyncAt ? formatClockTime(state.lastSyncAt) : "未开始"}`;
    deviceConnectButton.textContent = state.status === "online" || state.status === "syncing" ? "断开云端" : "连接云端";
    deviceUrlInput.value = state.cloudBaseUrl;
  };

  const createDeviceBridge = () => {
    deviceUrlInput.value = deviceUrlInput.value.trim() || DEFAULT_CLOUD_BASE_URL;
    deviceUrlInput.placeholder = DEFAULT_CLOUD_BASE_URL;

    const state = {
      status: "offline",
      cloudBaseUrl: deviceUrlInput.value.trim() || DEFAULT_CLOUD_BASE_URL,
      playerId: playerIdInput.value.trim() || DEFAULT_PLAYER_ID,
      deviceId: cloudDeviceIdInput.value.trim() || DEFAULT_DEVICE_ID,
      boardModel: TEST_DEVICE_BOARD,
      targetBoardModel: TARGET_DEVICE_BOARD,
      lastSyncAt: null,
      pollTimer: null,
      lastEventId: 0,
    };

    const getEventsUrl = () => `${state.cloudBaseUrl.replace(/\/$/, "")}/api/cloud/events`;
    const getSessionUrl = () =>
      `${state.cloudBaseUrl.replace(/\/$/, "")}/api/cloud/session?playerId=${encodeURIComponent(state.playerId)}&deviceId=${encodeURIComponent(state.deviceId)}&afterEventId=${state.lastEventId}`;

    const postCloudEvent = async (payload) => {
      const response = await fetch(getEventsUrl(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    };

    const syncNow = async (reason = "app_state_update") => {
      state.lastSyncAt = Date.now();
      await postCloudEvent({
        type: "cloud_state_sync",
        protocolVersion: DEVICE_PROTOCOL_VERSION,
        appVersion: APP_VERSION,
        playerId: state.playerId,
        deviceId: state.deviceId,
        reason,
        boardModel: state.targetBoardModel,
        playerState: createPlayerSnapshot(),
      });
      syncDevicePanel(state);
    };

	    const sendCatchResolved = async (requestId, assetName, expReward) => {
      await postCloudEvent({
        type: "catch_resolved",
        protocolVersion: DEVICE_PROTOCOL_VERSION,
        playerId: state.playerId,
        deviceId: state.deviceId,
        requestId,
        fish: {
          assetName,
          name_zh: resolveFishDetail(assetName).name_zh,
        },
        reward: {
          exp: expReward,
        },
        playerState: createPlayerSnapshot(),
      });
    };

	    const handleCatchRequest = async (payload, sourceLabel = "device") => {
      const requestId = payload.requestId ?? createId("catch");
      if (processedCatchIds.has(requestId)) {
        await syncNow("duplicate_catch_request");
        return;
      }

	      const asset = payload.assetName ? resolveFishAsset(payload.assetName) : pickRandom(hardwareCatchPool);
	      const assetName = getFishNameFromAsset(asset.src);
	      const detail = resolveFishDetail(assetName);
	      const overrideExpReward = Math.max(0, Math.floor(Number(payload.expReward) || 0));
	      const expReward = isLocalDebugHost && overrideExpReward > 0 ? overrideExpReward : getCatchExpReward(detail, playerState.level);

	      const unlockedNewEntry = appendBagItem(assetName, 1);
	      addExperience(expReward);
      playerState.lastCatch = {
        requestId,
        assetName,
        name_zh: detail.name_zh,
        source: sourceLabel,
        receivedAt: new Date().toISOString(),
      };
      rememberProcessedCatchId(requestId);

	      setDeviceEvent(`${state.boardModel} 通过云端上报钓到了 ${detail.name_zh}，已同步到手机背包。`);
	      syncPlayerStateViews("hardware_catch");
      queueCatchRewardAnimation(assetName, 1);
	      scheduleInventoryWriteBack();
	      if (unlockedNewEntry) {
	        queueNewEntryUnlock(assetName);
	      }
      await sendCatchResolved(requestId, assetName, expReward);
    };

    const handleMessagePayload = async (payload) => {
      if (!payload || typeof payload !== "object") {
        return;
      }

      if (payload.type === "device_online" || payload.type === "device_hello") {
        state.status = "online";
        state.playerId = payload.playerId ?? state.playerId;
        state.deviceId = payload.deviceId ?? state.deviceId ?? DEFAULT_DEVICE_ID;
        state.boardModel = payload.boardModel ?? state.boardModel;
        setDeviceEvent(`${state.boardModel} 已连上外部 WiFi，并进入云同步会话。`);
        syncDevicePanel(state);
        await syncNow("device_online");
        return;
      }

      if (payload.type === "device_catch_event" || payload.type === "button_pressed" || payload.type === "catch_request") {
        await handleCatchRequest(payload, payload.trigger === "boot_button" ? "boot_button" : "cloud_device");
        return;
      }

      if (payload.type === "encyclopedia_unlock" || payload.type === "new_fish_unlocked") {
        const asset = resolveFishAsset(payload.assetName);
        const assetName = getFishNameFromAsset(asset.src);
        const unlockedNewEntry = markFishCollected(assetName);
        persistPlayerState();
        if (unlockedNewEntry) {
          queueNewEntryUnlock(assetName);
          setDeviceEvent(`解锁了新的图鉴：${resolveFishDetail(assetName).name_zh}`);
        }
        scheduleInventoryWriteBack();
        await syncNow("encyclopedia_unlock");
        return;
      }

      if (payload.type === "device_shadow" || payload.type === "device_state") {
        state.playerId = payload.playerId ?? state.playerId;
        state.deviceId = payload.deviceId ?? state.deviceId;
        state.boardModel = payload.boardModel ?? state.boardModel;
        const pendingCatches = Array.isArray(payload.pendingCatches) ? payload.pendingCatches : [];
        for (const item of pendingCatches) {
          await handleCatchRequest(item, "device_pending");
        }
        setDeviceEvent(
          pendingCatches.length
            ? `收到设备离线积压的 ${pendingCatches.length} 次钓鱼记录，已经经云端补入背包。`
            : "收到设备云端影子状态，已回写手机端玩家状态。"
        );
        await syncNow("device_shadow_received");
        return;
      }

      if (payload.type === "sync_request") {
        setDeviceEvent("云端请求最新玩家存档，正在同步金币、等级和鱼数据。");
        await syncNow("cloud_sync_request");
        return;
      }

      if (payload.type === "sync_ack") {
        state.lastSyncAt = Date.now();
        setDeviceEvent("云端已确认最新玩家同步数据。");
        syncDevicePanel(state);
      }

      if (payload.type === "cloud_state_sync" && payload.playerState) {
        const nextState = sanitizePlayerState(payload.playerState);
        playerState.coins = nextState.coins;
        playerState.level = nextState.level;
        playerState.experience = nextState.experience;
        playerState.pondCapacity = nextState.pondCapacity;
        playerState.bagInventory = nextState.bagInventory;
        playerState.pondFish = nextState.pondFish;
        playerState.collectedFish = nextState.collectedFish;
        playerState.processedCatchIds = nextState.processedCatchIds;
        playerState.lastCatch = nextState.lastCatch;
        collectedFish.clear();
        nextState.collectedFish.forEach((assetName) => collectedFish.add(assetName));
        processedCatchIds.clear();
        nextState.processedCatchIds.forEach((requestId) => processedCatchIds.add(requestId));
        fishStates.slice().forEach((item) => removeFishVisualState(item));
        playerState.pondFish.forEach((pondFishRecord) => {
          spawnFishInPond(pondFishRecord);
        });
        syncPlayerStateViews("server_restore", { skipDeviceSync: true });
        setDeviceEvent("已从云端恢复最新玩家存档。");
      }
    };

    const pollSession = async () => {
      if (state.status !== "online" && state.status !== "syncing") {
        return;
      }

      try {
        const response = await fetch(getSessionUrl(), {
          method: "GET",
          cache: "no-store",
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        state.lastSyncAt = Date.now();
        state.lastEventId = Math.max(state.lastEventId, Number(payload.lastEventId) || 0);
        syncDevicePanel(state);

        if (payload.playerState) {
          await handleMessagePayload({
            type: "cloud_state_sync",
            playerState: payload.playerState,
          });
        }

        if (payload.deviceShadow) {
          await handleMessagePayload(payload.deviceShadow);
        }

        for (const event of payload.newEvents ?? []) {
          state.lastEventId = Math.max(state.lastEventId, Number(event.eventId) || 0);
          await handleMessagePayload(event.payload);
        }
      } catch (_error) {
        state.status = "error";
        setDeviceEvent("拉取云端同步数据失败，请检查云 API 地址和部署状态。");
        syncDevicePanel(state);
      }
    };

    const startPolling = () => {
      if (state.pollTimer) {
        window.clearInterval(state.pollTimer);
      }
      state.pollTimer = window.setInterval(() => {
        void pollSession();
      }, CLOUD_POLL_INTERVAL_MS);
    };

    const connect = async () => {
      state.cloudBaseUrl = (deviceUrlInput.value.trim() || DEFAULT_CLOUD_BASE_URL).replace(/\/$/, "");
      deviceUrlInput.value = state.cloudBaseUrl;
      state.playerId = playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
      state.deviceId = cloudDeviceIdInput.value.trim() || DEFAULT_DEVICE_ID;
      if (state.status === "online" || state.status === "syncing") {
        return;
      }

      state.status = "syncing";
      setDeviceEvent(`正在连接云端 ${state.cloudBaseUrl}，准备绑定玩家 ${state.playerId} 与设备 ${state.deviceId} ...`);
      syncDevicePanel(state);

      try {
        await postCloudEvent({
          type: "mobile_bind",
          protocolVersion: DEVICE_PROTOCOL_VERSION,
          appVersion: APP_VERSION,
          playerId: state.playerId,
          deviceId: state.deviceId,
          platform: "mobile-web-pwa",
          targetBoardModel: state.targetBoardModel,
        });
        state.status = "online";
        state.lastSyncAt = Date.now();
        setDeviceEvent("云连接已建立，手机网页将定时拉取设备同步状态。");
        syncDevicePanel(state);
        startPolling();
        await syncNow("mobile_bind");
        await pollSession();
      } catch (_error) {
        state.status = "error";
        setDeviceEvent("云连接失败，请检查云 API 地址、Vercel 部署和网络连通性。");
        syncDevicePanel(state);
      }
    };

    const disconnect = () => {
      if (state.pollTimer) {
        window.clearInterval(state.pollTimer);
        state.pollTimer = null;
      }
      state.status = "offline";
      setDeviceEvent("已手动断开云同步连接。");
      syncDevicePanel(state);
    };

    const simulateButtonCatch = async () => {
      try {
        await postCloudEvent({
          type: "device_catch_event",
          protocolVersion: DEVICE_PROTOCOL_VERSION,
          requestId: createId("sim"),
          playerId: state.playerId,
          deviceId: state.deviceId,
          trigger: "boot_button",
          boardModel: state.boardModel,
        });
        await pollSession();
      } catch (_error) {
        setDeviceEvent("模拟钓鱼事件发送失败，请先连接云端。");
      }
    };

    const ingestMessage = async (payload) => {
      await postCloudEvent(
        {
          ...payload,
          playerId: payload?.playerId ?? state.playerId,
          deviceId: payload?.deviceId ?? state.deviceId,
        }
      );
      await pollSession();
    };

    return {
      state,
      connect,
      disconnect,
      simulateButtonCatch,
      notifyStateChanged(reason) {
        if (state.status === "online" || state.status === "syncing") {
          void syncNow(reason);
        }
      },
      ingestMessage(payload) {
        void ingestMessage(payload);
      },
    };
  };

  const createDriftBottleService = () => {
    const state = {
      isLoading: false,
      playerId: playerIdInput.value.trim() || DEFAULT_PLAYER_ID,
    };

    const syncSnapshotIntoState = (payload) => {
      if (!payload || typeof payload !== "object") {
        return;
      }
      playerState.driftBottleNotes = Array.isArray(payload.playerNotes) ? payload.playerNotes : playerState.driftBottleNotes;
      playerState.seaBottleCount = Array.isArray(payload.seaPool) ? payload.seaPool.length : playerState.seaBottleCount;
      syncPlayerStateViews("drift_bottle_snapshot", { skipDeviceSync: true });
    };

    const refresh = async ({ silent = false } = {}) => {
      state.playerId = playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
      if (!silent) {
        setDriftBottleStatus("正在同步漂流瓶记录。");
      }
      const payload = await supabasePlayerService.refreshDriftBottleSnapshot({ silent: true });
      syncSnapshotIntoState(payload);
      if (!silent) {
        setDriftBottleStatus(payload.seaPool?.length ? `海面上现在有 ${payload.seaPool.length} 个漂流瓶。` : "海面暂时很安静。");
      }
      return payload;
    };

    const catchBottle = async () => {
      state.playerId = playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
      setDriftBottleStatus("正在钓起一封漂流瓶...");
      const payload = await supabasePlayerService.catchDriftBottle();
      syncSnapshotIntoState(payload);
      if (payload.caughtBottle) {
        setDriftBottleStatus(`你捞到了一封来自 ${payload.caughtBottle.authorAlias || "匿名钓手"} 的漂流瓶。`);
        driftBottlePage = 0;
        setDriftBottleTab("caught");
      } else {
        setDriftBottleStatus("这会儿海面上没有新的漂流瓶。");
      }
      return payload;
    };

    const sendBottle = async () => {
      state.playerId = playerIdInput.value.trim() || DEFAULT_PLAYER_ID;
      const content = driftBottleTextarea.value.trim();
      const alias = driftBottleAliasInput.value.trim();
      if (!content) {
        setDriftBottleStatus("先写点内容，再把漂流瓶投出去。");
        driftBottleTextarea.focus();
        return null;
      }

      setDriftBottleStatus("正在把你的漂流瓶放回海里，等别人来钓到。");
      const payload = await supabasePlayerService.sendDriftBottle({
        alias,
        content,
      });
      syncSnapshotIntoState(payload);
      driftBottleTextarea.value = "";
      driftBottleCount.textContent = "0/160";
      setDriftBottleStatus("你的漂流瓶已经投放出去了。");
      setDriftBottleTab("throw");
      return payload;
    };

    const open = async () => {
      closeFishDetail();
      closeMap();
      closeEncyclopedia();
      closeBag();
      closeRodPanel();
      hideSellLayer();
      cancelLongPress();
      driftBottlePage = 0;
      setDriftBottleTab("throw");
      driftBottleModal.classList.add("is-open");
      driftBottleModal.setAttribute("aria-hidden", "false");
      renderDriftBottleNotes();
      try {
        await refresh();
      } catch (_error) {
        setDriftBottleStatus("漂流瓶海域暂时连不上共享数据，确认接口部署后再试。");
      }
    };

    return {
      open,
      close: closeDriftBottleModal,
      refresh,
      catchBottle,
      sendBottle,
    };
  };

  deviceBridge = createDeviceBridge();
  driftBottleService = createDriftBottleService();
  supabasePlayerService = createSupabasePlayerService();
  syncDevicePanel(deviceBridge.state);
  updateProtocolPreview();
  supabasePlayerService.startAutoRefresh();

  void supabasePlayerService.refreshPlayerSnapshot({ silent: true }).catch(() => {});

  const bridgeApi = {
    connect: () => deviceBridge.connect(),
    disconnect: () => deviceBridge.disconnect(),
    simulateCatch: () => deviceBridge.simulateButtonCatch(),
    syncNow: () => deviceBridge.notifyStateChanged("manual_sync"),
    getPlayerState: () => createPlayerSnapshot(),
    showNewEntry: (assetName) => queueNewEntryUnlock(normalizeFishAssetName(assetName)),
    previewBagReward: (assetName) => triggerCatchRewardPreview(assetName),
    ingestDeviceMessage: (payload) => deviceBridge.ingestMessage(payload),
  };
  window.fishermanBridge = bridgeApi;
  globalThis.fishermanBridge = bridgeApi;
  window.__fishermanBootMarker = "init-bridge-ready";

  if ("serviceWorker" in navigator) {
    const isLocalDebugHost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.protocol === "file:";
    const disableServiceWorker = isLocalDebugHost || safeStorageGet("fisherman:disable-sw") === "1";

    window.addEventListener("load", () => {
      if (disableServiceWorker) {
        navigator.serviceWorker
          .getRegistrations()
          .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
          .catch(() => {});
        return;
      }

      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  playerState.pondFish.forEach((pondFishRecord) => {
    spawnFishInPond(pondFishRecord);
  });

  resetOverlayState();
  renderHud();
  renderDriftBottleBadge();
  renderDriftBottleNotes();
  renderBag();
  renderRodPanel();
  resetLayout();
  window.addEventListener("resize", resetLayout);
  window.visualViewport?.addEventListener("resize", resetLayout);
  window.visualViewport?.addEventListener("scroll", resetLayout);
  driftBottleService.refresh({ silent: true }).catch(() => {});

  if (isMobileLikeViewport) {
    let lastTouchEndAt = 0;

    document.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches.length > 1) {
          event.preventDefault();
        }
      },
      { passive: false }
    );

    document.addEventListener(
      "touchend",
      (event) => {
        const now = Date.now();
        if (now - lastTouchEndAt < 280) {
          event.preventDefault();
        }
        lastTouchEndAt = now;
      },
      { passive: false }
    );

    document.addEventListener("gesturestart", (event) => {
      event.preventDefault();
    });

    document.addEventListener("gesturechange", (event) => {
      event.preventDefault();
    });

    document.addEventListener("gestureend", (event) => {
      event.preventDefault();
    });

    document.addEventListener("contextmenu", (event) => {
      event.preventDefault();
    });

    document.addEventListener("selectstart", (event) => {
      event.preventDefault();
    });

    document.addEventListener("copy", (event) => {
      event.preventDefault();
    });
  }

  let lastTime = performance.now();

  const tick = (timeMs) => {
    const delta = Math.min(0.04, (timeMs - lastTime) / 1000);
    lastTime = timeMs;
    const encyclopediaOpen = isEncyclopediaOpen();
    const bounds = fishLayerBounds;

    if (!encyclopediaOpen) {
      foodItems.slice().forEach((food) => {
        food.life -= delta;
        food.y += delta * 6;
        food.element.style.top = `${food.y}px`;
        if (food.life <= 0) {
          removeFood(food);
        }
      });
    }

    fishStates.forEach((state) => {
      state.moodCooldown -= delta;
      state.moodDuration -= delta;
      state.drift += delta;
      state.wanderSeed += delta * 0.8;
      state.burstCooldown -= delta;
      state.burstTime -= delta;
      state.pokeTime -= delta;

      if (state.pokeTime <= 0) {
        state.pokeOffsetX += (0 - state.pokeOffsetX) * Math.min(1, delta * 16);
        state.pokeOffsetY += (0 - state.pokeOffsetY) * Math.min(1, delta * 16);
        state.pokeRotation += (0 - state.pokeRotation) * Math.min(1, delta * 18);
      }

      if (state.burstTime <= 0 && state.burstCooldown <= 0 && Math.random() < 0.012) {
        state.burstIntensity = randomBetween(1.65, 2.25);
        state.burstTime = randomBetween(0.55, 1.15);
        state.burstCooldown = randomBetween(5, 12);
      }

      if (state.moodDuration <= 0 && state.moodElement.classList.contains("is-visible")) {
        state.moodElement.classList.remove("is-visible");
        state.moodPlacementLocked = false;
        if (state.moodDialogMode === "text") {
          clearTextDialogLayout(state.moodElement);
        }
        state.moodCooldown = 6 + Math.random() * 10;
      }

      if (!encyclopediaOpen && !isBagOpen() && state.moodCooldown <= 0 && !state.moodElement.classList.contains("is-visible")) {
        showFishDialogue(state, fishStates, "ambient");
      }

      if (longPress?.state === state && !longPress.completed) {
        const elapsed = timeMs - longPress.startedAt;
        updateHoldRingPosition(state);
        if (elapsed >= LONG_PRESS_PROGRESS_DELAY) {
          const progress = clamp(
            (elapsed - LONG_PRESS_PROGRESS_DELAY) / Math.max(1, LONG_PRESS_DURATION - LONG_PRESS_PROGRESS_DELAY),
            0,
            1
          );
          holdRing.classList.add("is-visible");
          holdRing.style.setProperty("--hold-progress", `${Math.round(progress * 360)}deg`);
        } else {
          hideHoldRing();
        }
      }

      const swimBounds = getSwimBounds(state, bounds);
      state.hunger = clamp(state.hunger + delta * 1.1, 0, 100);
      state.annoyance = clamp(state.annoyance - delta * 4, 0, 100);
      state.mood = clamp(state.mood + delta * 0.8 - (state.hunger > 82 ? delta * 1.3 : 0), 0, 100);

      const distanceX = state.targetX - state.x;
      const distanceY = state.targetY - state.y;
      const distance = Math.hypot(distanceX, distanceY);

      if (state.pauseTime > 0) {
        state.pauseTime -= delta;
        state.vx *= 0.92;
        state.vy *= 0.92;
      } else if (state.foodTarget && distance <= Math.max(18, state.targetThreshold + 6)) {
        state.hunger = clamp(state.hunger - 38, 0, 100);
        state.mood = clamp(state.mood + 16, 0, 100);
        state.lastFedAt = performance.now();
        state.dialogSilenceUntil = 0;
        showFishDialogue(state, fishStates, "justFed", { force: true });
        removeFood(state.foodTarget);
        state.foodTarget = null;
        state.pauseTime = randomBetween(0.4, 1.1);
        chooseTarget(state, bounds, fishStates);
      } else if (distance <= state.targetThreshold) {
        if (state.foodTarget) {
          state.targetThreshold = Math.max(18, state.targetThreshold);
          state.targetX = state.foodTarget.x;
          state.targetY = state.foodTarget.y;
          state.initialTargetDistance = Math.max(1, Math.hypot(state.targetX - state.x, state.targetY - state.y));
          state.pauseTime = 0;
          return;
        }
        state.pauseTime = randomBetween(0.6, 2);
        chooseTarget(state, bounds, fishStates);
      } else {
        const directionX = distanceX / distance;
        const directionY = distanceY / distance;
        const driftX = Math.sin(state.wanderSeed) * 2.2;
        const driftY = Math.cos(state.wanderSeed * 0.8) * 1.8;
        const desiredSpeed = state.burstTime > 0 ? state.cruiseSpeed * state.burstIntensity : state.cruiseSpeed;
        const acceleration = state.burstTime > 0 ? 3.8 : 1.4;
        state.targetSpeed = desiredSpeed;
        state.speed += (state.targetSpeed - state.speed) * Math.min(1, delta * acceleration);
        const step = Math.min(distance, state.speed * delta);

        state.vx = directionX * state.speed + driftX;
        state.vy = directionY * state.speed + driftY;
        state.x += directionX * step + driftX * delta;
        state.y += directionY * step + driftY * delta;
      }

      state.x = clamp(state.x, swimBounds.minX, swimBounds.maxX);
      state.y = clamp(state.y, swimBounds.minY, swimBounds.maxY);
      updateRotation(state, distance, delta);
      applyTransform(state, timeMs);
    });

    const bottleSwimBounds = getSwimBounds(driftBottleFloatState, bounds);
    driftBottleFloatState.wanderSeed += delta * 0.42;
    const bottleDistanceX = driftBottleFloatState.targetX - driftBottleFloatState.x;
    const bottleDistanceY = driftBottleFloatState.targetY - driftBottleFloatState.y;
    const bottleDistance = Math.hypot(bottleDistanceX, bottleDistanceY);

    if (bottleDistance <= driftBottleFloatState.targetThreshold) {
      chooseTarget(driftBottleFloatState, bounds, fishStates);
    } else {
      const directionX = bottleDistanceX / Math.max(1, bottleDistance);
      const directionY = bottleDistanceY / Math.max(1, bottleDistance);
      const driftX = Math.sin(driftBottleFloatState.wanderSeed) * 1.2;
      const driftY = Math.cos(driftBottleFloatState.wanderSeed * 0.7) * 1.4;
      driftBottleFloatState.speed += (driftBottleFloatState.targetSpeed - driftBottleFloatState.speed) * Math.min(1, delta * 1.2);
      const step = Math.min(bottleDistance, driftBottleFloatState.speed * delta);

      driftBottleFloatState.vx = directionX * driftBottleFloatState.speed + driftX;
      driftBottleFloatState.vy = directionY * driftBottleFloatState.speed + driftY;
      driftBottleFloatState.x += directionX * step + driftX * delta;
      driftBottleFloatState.y += directionY * step + driftY * delta;
    }

    driftBottleFloatState.x = clamp(driftBottleFloatState.x, bottleSwimBounds.minX, bottleSwimBounds.maxX);
    driftBottleFloatState.y = clamp(driftBottleFloatState.y, bottleSwimBounds.minY, bottleSwimBounds.maxY);
    applyDriftBottleTransform(timeMs);

    requestAnimationFrame(tick);
  };

  requestAnimationFrame((timeMs) => {
    lastTime = timeMs;
    tick(timeMs);
  });

  detailBackdrop?.addEventListener("click", closeFishDetail);
  detailClose?.addEventListener("click", closeFishDetail);
  driftBottleButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isDriftBottleOpen()) {
      closeDriftBottleModal();
      return;
    }
    driftBottleService.open();
  });
  driftBottleBackdrop?.addEventListener("click", closeDriftBottleModal);
  driftBottleClose?.addEventListener("click", closeDriftBottleModal);
  driftBottleTabs.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTab = button.dataset.tab === "caught" ? "caught" : "throw";
      setDriftBottleTab(nextTab);
      if (nextTab === "caught") {
        renderDriftBottleNotes();
      }
    });
  });
  driftBottlePrevPage.addEventListener("click", () => {
    driftBottlePage -= 1;
    renderDriftBottleNotes();
  });
  driftBottleNextPage.addEventListener("click", () => {
    driftBottlePage += 1;
    renderDriftBottleNotes();
  });
  driftBottleSendButton.addEventListener("click", () => {
    driftBottleService.sendBottle().catch(() => {
      setDriftBottleStatus("投放失败，请检查网络或接口配置。");
    });
  });
  driftBottleTextarea.addEventListener("input", () => {
    driftBottleCount.textContent = `${driftBottleTextarea.value.length}/160`;
  });
  mapButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isMapOpen()) {
      closeMap();
      return;
    }
    openMap();
  });
  encyclopediaButton.addEventListener("click", (event) => {
    event.stopPropagation();
    openEncyclopedia();
  });
  bagButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isBagOpen()) {
      closeBag();
      return;
    }
    openBag();
  });
  mapBackdrop?.addEventListener("click", closeMap);
  mapClose?.addEventListener("click", closeMap);
  newEntryBackdrop?.addEventListener("click", closeNewEntry);
  fishingRodButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleRodPanel();
  });
  rodPanelBackdrop?.addEventListener("click", closeRodPanel);
  rodPanelClose?.addEventListener("click", closeRodPanel);
  mapMarkers.addEventListener("click", (event) => {
    const marker = event.target.closest(".map-marker--fish");
    if (!marker) {
      return;
    }
    event.stopPropagation();
    mapMarkers.querySelectorAll(".map-marker--fish.is-selected").forEach((selectedMarker) => {
      selectedMarker.classList.remove("is-selected");
    });
    marker.classList.add("is-selected");
    showMapLocationInfo(marker.dataset.locationId);
  });
  encyclopediaBackdrop?.addEventListener("click", closeEncyclopedia);
  encyclopediaClose?.addEventListener("click", closeEncyclopedia);
  encyclopediaPrev.addEventListener("click", () => {
    encyclopediaPage -= 1;
    renderEncyclopedia();
  });
  encyclopediaNext.addEventListener("click", () => {
    encyclopediaPage += 1;
    renderEncyclopedia();
  });
  encyclopediaGrid.addEventListener("click", (event) => {
    const entryButton = event.target.closest(".encyclopedia-entry");
    if (!entryButton) {
      return;
    }

    const entry = encyclopediaEntries[Number(entryButton.dataset.entryIndex)];
    setEncyclopediaInfo(entry, collectedFish.has(entry.assetName));
  });
  bagPrev.addEventListener("click", () => {
    bagPage -= 1;
    renderBag();
  });
  bagNext.addEventListener("click", () => {
    bagPage += 1;
    renderBag();
  });
  bagSlots.addEventListener("pointerdown", (event) => {
    const slot = event.target.closest(".bag-slot");
    if (!slot) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const assetName = slot.dataset.assetName;
    if (getBagCount(assetName) <= 0) {
      return;
    }
    slot.setPointerCapture?.(event.pointerId);
    startDrag({ asset: resolveFishAsset(assetName), assetName, source: "bag", pointerId: event.pointerId }, event);
  });
  bagSlots.addEventListener("pointermove", moveDrag);
  bagSlots.addEventListener("pointerup", finishDrag);
  bagSlots.addEventListener("pointercancel", cancelDrag);
  sellButton.addEventListener("click", (event) => {
    event.stopPropagation();
    sellSelectedFish();
  });
  rechargeButton.addEventListener("click", (event) => {
    event.stopPropagation();
    rechargeCoinsForTest();
  });
  deviceConnectButton.addEventListener("click", () => {
    if (deviceBridge.state.status === "online" || deviceBridge.state.status === "syncing") {
      deviceBridge.disconnect();
      return;
    }
    deviceBridge.connect();
  });
  deviceSimulateButton.addEventListener("click", () => {
    deviceBridge.simulateButtonCatch();
  });
  hudBagRewardButton.addEventListener("click", () => {
    const assetName = triggerCatchRewardPreview();
    setDeviceEvent(`已触发测试入包动画：${resolveFishDetail(assetName).name_zh}`);
  });
  hudNewEntryButton.addEventListener("click", () => {
    const assetName = triggerNewEntryPreview();
    setDeviceEvent(`已触发测试新图鉴解锁：${resolveFishDetail(assetName).name_zh}`);
  });
  hudAddFishButton.addEventListener("click", () => {
    const result = addRandomFishToBagForTest();
    setDeviceEvent(
      result.unlockedNewEntry
        ? `已测试加鱼：${result.detail.name_zh} 入包，并触发新图鉴解锁。`
        : `已测试加鱼：${result.detail.name_zh} 入包。`
    );
  });
  deviceUrlInput.addEventListener("change", updateProtocolPreview);
  deviceUrlInput.addEventListener("input", updateProtocolPreview);
  playerIdInput.addEventListener("change", updateProtocolPreview);
  playerIdInput.addEventListener("input", updateProtocolPreview);
  playerIdInput.addEventListener("change", () => {
    supabasePlayerService?.refreshPlayerSnapshot({ silent: true }).catch(() => {});
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      void supabasePlayerService?.refreshPlayerSnapshot({ silent: true, force: true }).catch(() => {});
    }
  });
  window.addEventListener("focus", () => {
    void supabasePlayerService?.refreshPlayerSnapshot({ silent: true, force: true }).catch(() => {});
  });
  window.addEventListener("pageshow", () => {
    void supabasePlayerService?.refreshPlayerSnapshot({ silent: true, force: true }).catch(() => {});
  });
  cloudDeviceIdInput.addEventListener("change", updateProtocolPreview);
  cloudDeviceIdInput.addEventListener("input", updateProtocolPreview);
  rodPanel.addEventListener("click", handleRodPanelDetailClick);
  rodPanel.addEventListener("pointerdown", (event) => {
    if (!rodPanelDetail.classList.contains("is-visible")) {
      return;
    }
    if (getRodPanelDetailTrigger(event.target) || isInsideRodPanelDetailCard(event.target)) {
      return;
    }
    hideRodPanelDetail();
  });
  rodPanelAvatarInput.addEventListener("change", (event) => {
    const [file] = event.target.files ?? [];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        return;
      }
      rodPanelData.profile.avatar = reader.result;
      rodPanelAvatarImage.src = reader.result;
    });
    reader.readAsDataURL(file);
  });
  window.addEventListener("pointerdown", (event) => {
    if (!confirmCatchRewardFlight()) {
      return;
    }
    if (event.target instanceof Element) {
      const isHudTestButton = event.target.closest(".hud-test-button");
      if (isHudTestButton) {
        event.stopPropagation();
      }
    }
  }, true);
  window.addEventListener("pointerdown", handleRodPanelDetailDismiss);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFishDetail();
      closeMap();
      closeNewEntry();
      closeEncyclopedia();
      closeDriftBottleModal();
      closeRodPanel();
      closeBag();
      hideSellLayer();
    }
  });
  window.addEventListener("pointermove", moveDrag);
  window.addEventListener("pointerup", finishDrag);

  aquariumArea.addEventListener("click", (event) => {
    if (isBagOpen() || isMapOpen()) {
      return;
    }

    const ignoredTarget = event.target.closest(
      ".top-progress, .stats-panel, .side-nav, .bottom-decor, .device-bridge, .fishing-rod-button, .drift-bottle-button, .rod-panel, .drift-bottle-modal"
    );
    if (ignoredTarget) {
      return;
    }

    if (sellLayer.classList.contains("is-visible")) {
      hideSellLayer();
      return;
    }

    const layerRect = fishLayer.getBoundingClientRect();
    const x = event.clientX - layerRect.left;
    const y = event.clientY - layerRect.top;

    if (x >= 0 && x <= layerRect.width && y >= 0 && y <= layerRect.height) {
      createFood(x, y);
    }
  });
};

if (document.readyState === "loading") {
  window.addEventListener(
    "DOMContentLoaded",
    () => {
      try {
        initFishPond();
      } catch (error) {
        reportFishermanInitError(error);
        throw error;
      }
    },
    { once: true }
  );
} else {
  try {
    initFishPond();
  } catch (error) {
    reportFishermanInitError(error);
    throw error;
  }
}
