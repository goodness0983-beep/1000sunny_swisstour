export type ArticleCategory = {
  slug: string;
  title: string;
  description: string;
  articleSlugs: string[];
};

export const articleCategories: ArticleCategory[] = [
  {
    slug: "scenic-trains",
    title: "景觀列車",
    description: "冰河列車、黃金列車、伯連納快車等瑞士景觀鐵道攻略。",
    articleSlugs: [
      "bernina-express-guide",
      "centovalli-railway-locarno-domodossola",
      "glacier-express-complete-guide",
      "golden-pass-line-guide",
      "grand-train-tour-of-switzerland-2026-guide",
      "swiss-night-train-nightjet-guide",
    ],
  },
  {
    slug: "cities-attractions",
    title: "城市與景點",
    description: "瑞士城市、名峰與經典景點的深度介紹。",
    articleSlugs: [
      "appenzell-traditional-village-cheese-guide",
      "geneva-complete-guide",
      "grindelwald-first-guide",
      "interlaken-complete-guide",
      "jungfraujoch-complete-guide",
      "lauterbrunnen-waterfall-valley-guide",
      "lucerne-one-day-guide",
      "matterhorn-zermatt-complete-guide",
      "mont-blanc-aiguille-du-midi-guide",
      "mount-pilatus-guide",
      "stanserhorn-cabrio-cable-car-guide",
    ],
  },
  {
    slug: "trip-planning",
    title: "行程規劃",
    description: "季節、預算、交通票券與行程安排相關文章。",
    articleSlugs: [
      "swiss-travel-pass-guide",
      "switzerland-autumn-travel-guide",
      "switzerland-budget-guide",
      "switzerland-diy-fatigue-group-tour",
      "switzerland-diy-vs-group-tour",
      "switzerland-honeymoon-itinerary",
      "switzerland-solo-travel-guide",
      "switzerland-spring-travel-guide",
      "switzerland-travel-faq",
      "switzerland-trip-checklist",
    ],
  },
  {
    slug: "practical-info",
    title: "實用資訊",
    description: "入境、通訊、飲食、匯率與季節實用整理。",
    articleSlugs: [
      "etias-2026-switzerland-guide",
      "switzerland-currency-tipping-guide",
      "switzerland-food-guide",
      "switzerland-sim-wifi-guide",
      "switzerland-ski-season-guide",
    ],
  },
  {
    slug: "special-purpose-trips",
    title: "客製化行程",
    description: "特殊目的與主題行程相關文章。",
    articleSlugs: ["switzerland-shopping-agent-trip"],
  },
];

export function getArticleCategory(slug: string): ArticleCategory | undefined {
  return articleCategories.find((category) => category.slug === slug);
}
