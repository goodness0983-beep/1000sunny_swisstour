import { officialTours, type OfficialTour } from "./official-tours";
import { legacyItineraryDetails } from "./legacy-itineraries";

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
  image?: string;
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
  return (
    legacyItineraryDetails.find((i) => i.slug === slug) ||
    itineraries.find((i) => i.slug === slug)
  );
}

export function getAllItinerarySlugs(): string[] {
  return [
    ...legacyItineraryDetails.map((i) => i.slug),
    ...itineraries.map((i) => i.slug),
  ];
}

// 已下架的舊行程網址導回行程總覽，避免繼續露出該內容。
export const legacyItineraryRedirects: Record<string, string> = {
  "9days-swisswinter": "/itineraries",
};
