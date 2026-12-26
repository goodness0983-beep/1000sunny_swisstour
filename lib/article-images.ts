const LOCAL_ARTICLE_IMAGES: Record<string, string> = {
  "bernina-express-guide": "/images/articles/bernina-1.jpg",
  "switzerland-budget-guide": "/images/articles/budget-1.jpg",
  "switzerland-trip-checklist": "/images/articles/checklist-1.jpg",
  "switzerland-currency-tipping-guide": "/images/articles/currency-1.jpg",
  "switzerland-diy-vs-group-tour": "/images/articles/diyvsgroup-1.jpg",
  "switzerland-travel-faq": "/images/articles/faq-1.jpg",
  "geneva-complete-guide": "/images/articles/geneva-1.jpg",
  "glacier-express-complete-guide": "/images/articles/glacier-1.jpg",
  "golden-pass-line-guide": "/images/articles/goldenpass-2.jpg",
  "grindelwald-first-guide": "/images/articles/grindelwald-1.jpg",
  "interlaken-complete-guide": "/images/articles/interlaken-1.jpg",
  "jungfraujoch-complete-guide": "/images/articles/jungfraujoch.jpg",
  "lucerne-one-day-guide": "/images/articles/lucerne-1.jpg",
  "matterhorn-zermatt-complete-guide": "/images/articles/matterhorn-2.jpg",
  "mont-blanc-aiguille-du-midi-guide": "/images/articles/montblanc-1.jpg",
  "mount-pilatus-guide": "/images/articles/pilatus-1.jpg",
  "switzerland-ski-season-guide": "/images/articles/ski-1.jpg",
  "swiss-travel-pass-guide": "/images/articles/travelpass-2.jpg",
};

export function getLocalArticleImage(slug: string): string | undefined {
  return LOCAL_ARTICLE_IMAGES[slug];
}
