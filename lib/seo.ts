export const siteConfig = {
  name: "瑞士旅遊專賣店｜瑞士團體旅遊與行程規劃",
  shortName: "瑞士旅遊專賣店",
  description:
    "瑞士旅遊專賣店整理 10 天、12 天、13 天、14 天與 18 天瑞士團體行程與直客價，並提供交通、季節與預算說明。加入官方 LINE 即可詢問出發日與適合的團體行程。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://switzerland-travel.vercel.app",
  locale: "zh_TW",
  keywords: [
    "瑞士旅遊",
    "瑞士自由行",
    "瑞士旅遊懶人包",
    "瑞士行程",
    "瑞士旅遊行程",
    "瑞士跟團",
    "瑞士旅行團",
    "瑞士鐵道旅遊",
    "瑞士旅遊推薦",
    "瑞士團體旅遊",
    "瑞士18天",
  ],
};

export const lineConfig = {
  displayName: "瑞士旅遊專賣店",
  lineId: "@switzerlandtravel",
  addFriendUrl: "https://lin.ee/qsRxyrm",
};

export const officialJourneyUrl = "https://switzerland-travel.tw/journey/";

// 品牌標語，用於 Footer／Header 等需要簡短介紹的地方
export const tagline = "千陽號旅行社｜瑞士團體旅遊專賣店";

// Footer 快速連結（僅連到外部既有頁面，不在本站另外建立內容）
export const footerLinks = [
  { label: "瑞士團體行程總覽", href: officialJourneyUrl },
  { label: "匯率查詢", href: "https://rate.bot.com.tw/xrt?Lang=zh-tw&redirect=true" },
  {
    label: "天氣查詢",
    href: "https://www.myswitzerland.com/zh-hant/planning/weather-climate/forecast-for-switzerland/",
  },
  { label: "防詐騙提醒", href: "https://switzerland-travel.tw/anti-fraud-reminder/" },
  { label: "隱私權政策", href: "https://switzerland-travel.tw/privacy-policy/" },
];

// 服務專員與公司合法登記資訊（旅行社網站慣例必須揭露，也是重要的信任背書 SEO 元素）
export const companyInfo = {
  agentName: "鄧涵榛 (小榛)",
  agentTitle: "熱情服務專員",
  bookingPhone: "02-77420416",
  bookingPhoneHref: "0277420416",
  companyName: "千陽號旅行社有限公司中山分公司",
  companyType: "甲種旅行社",
  address: "台北市中山區民生東路一段13號8樓",
  representative: "李榮朋",
  travelBureauNo: "868201",
  qualityAssuranceNo: "北2690號",
  mainPhone: "02-2599-3552",
  mainPhoneHref: "0225993552",
  fax: "02-2521-0349",
  email: "tour@1000sunnytour.com.tw",
};

/**
 * 將文章圖片轉成絕對網址。
 * 已是 http(s) 的網址直接使用，避免再拼接網站 origin 造成兩個網址黏在一起。
 */
export function toAbsoluteImageUrl(
  image: string | null | undefined,
  siteUrl: string = siteConfig.url
): string | undefined {
  if (!image) return undefined;
  const trimmed = image.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  const origin = siteUrl.replace(/\/$/, "");
  return trimmed.startsWith("/") ? `${origin}${trimmed}` : `${origin}/${trimmed}`;
}
