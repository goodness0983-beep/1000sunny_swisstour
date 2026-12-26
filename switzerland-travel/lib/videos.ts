export type SiteVideo = {
  id: string;
  title: string;
  description: string;
  vertical?: boolean;
};

// 影片清單整理自目前線上 /videos，並移除 9 天行程與表情符號。
export const featuredVideos: SiteVideo[] = [
  {
    id: "lzmizcPaYsI",
    title: "小榛平常在哪上班？今天帶你們來看看",
    description: "幕後花絮，看看服務專員平常工作的樣子。",
  },
  {
    id: "0dJk6zBDKfA",
    title: "夏慕尼街頭的療癒表演",
    description: "18 天行程途經法國夏慕尼，街頭巧遇的驚喜片刻。",
  },
  {
    id: "U5FvgXGwgb0",
    title: "一般旅行社不會去的景點，我們都去了!",
    description: "行程特色分享，帶你看不一樣的瑞士。",
  },
  {
    id: "krl4QZNXSF0",
    title: "瑞士人不愛喝熱水，最天然的冰箱就在戶外",
    description: "瑞士在地文化小知識。",
  },
  {
    id: "hnL9KwuMh4U",
    title: "瑞士夏天只有兩個月，冷氣在歐洲其實很稀有的!!",
    description: "出發前一定要知道的氣候小知識。",
  },
  {
    id: "U2aa61LPL20",
    title: "歐洲上廁所是要付費的，但是在這個地方上不用錢!!",
    description: "旅途中實用的省錢小撇步。",
  },
  {
    id: "QthK0C725F0",
    title: "台灣人去瑞士不會穿衣服？掌握洋蔥式穿搭法，輕鬆對應溫差！！",
    description: "行前打包必看，溫差再大都不怕。",
  },
  {
    id: "sjMQ38tmc3k",
    title: "瑞士鐵道旅遊沒遊覽車，那我的大行李怎麼辦？",
    description: "鐵道旅遊常見疑問，行李怎麼安排。",
  },
  {
    id: "THDHsytNhR4",
    title: "遊客對比後直呼：北歐美景不及瑞士！",
    description: "旅客真實回饋分享。",
  },
  {
    id: "Hm0bUbqZSiU",
    title: "別再只看瑞士的照片了，下一次換你出發！",
    description: "瑞士很美，照片比不上親眼看到的那一刻。10 天、12 天、13 天、14 天、18 天都可以，一年四季也都有不同的瑞士風景。",
  },
  {
    id: "t6mm6pHOCio",
    title: "2027瑞士鐵道18天講座回放",
    description: "講座回放整理六大名峰、三大景觀列車與十大特色山城。18 天瑞士純鐵道漫遊直客價 NT$264,000 起。",
  },
];

export const shortVideos: SiteVideo[] = [
  {
    id: "UMVwArv5t8o",
    title: "瑞士的消費",
    description: "出發前先有心理準備。",
    vertical: true,
  },
  {
    id: "TG5ozaTzfi4",
    title: "瑞士旅行別穿新鞋",
    description: "行前打包小提醒。",
    vertical: true,
  },
  {
    id: "kZTg_i1xkdI",
    title: "在瑞士吃什麼",
    description: "當地美食快速導覽。",
    vertical: true,
  },
  {
    id: "P-4mmSy7mps",
    title: "瑞士健行必知裝備指南",
    description: "健行行程前的裝備準備。",
    vertical: true,
  },
  {
    id: "WtOBhqNrkLs",
    title: "瑞士搭錯車有多可怕",
    description: "鐵道旅遊的搭車小提醒。",
    vertical: true,
  },
];

export const homeVideos = featuredVideos.filter((video) =>
  ["U5FvgXGwgb0", "THDHsytNhR4", "0dJk6zBDKfA"].includes(video.id)
);
