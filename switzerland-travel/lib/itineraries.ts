import { officialTours, type OfficialTour } from "./official-tours";

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
};

export type Itinerary = {
  slug: string;
  theme: string;
  days: number;
  title: string;
  summary: string;
  highlights: string[];
  suitFor: string;
  priceFrom: string;
  sourceUrl: string;
  schedule: ItineraryDay[];
};

function tourToItinerary(tour: OfficialTour): Itinerary {
  const slug = tour.officialUrl.replace(/\/$/, "").split("/").pop() || tour.title;
  return {
    slug,
    theme: `${tour.days} 天團體行程`,
    days: tour.days,
    title: tour.title,
    summary: tour.summary,
    highlights: [],
    suitFor: tour.suitFor,
    priceFrom: tour.priceFrom,
    sourceUrl: tour.officialUrl,
    schedule: [],
  };
}

// 行程卡片一律對應瑞士官網目前在架的團體行程，價格使用直客價。
export const itineraries: Itinerary[] = officialTours.map(tourToItinerary);

export function getItineraryBySlug(slug: string): Itinerary | undefined {
  return itineraries.find((i) => i.slug === slug);
}

export function getAllItinerarySlugs(): string[] {
  return itineraries.map((i) => i.slug);
}

// 舊站內行程網址導向對應官網頁或本站行程總覽，避免繼續露出已下架內容。
export const legacyItineraryRedirects: Record<string, string> = {
  "9days-swisswinter": "/itineraries",
  "12days-classic-switzerland":
    "https://switzerland-travel.tw/journey/12days/swiss-12days-aescher-classic-rail/",
  "14days-six-hikes-grand-tour":
    "https://switzerland-travel.tw/journey/14days/swiss-14days-pure-hiking/",
  "18days-railways": "https://switzerland-travel.tw/journey/18days/18days-railways/",
};
