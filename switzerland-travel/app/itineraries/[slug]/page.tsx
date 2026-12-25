import { notFound, redirect } from "next/navigation";
import {
  getItineraryBySlug,
  legacyItineraryRedirects,
} from "@/lib/itineraries";

export function generateStaticParams() {
  return Object.keys(legacyItineraryRedirects).map((slug) => ({ slug }));
}

export default function ItineraryPage({
  params,
}: {
  params: { slug: string };
}) {
  const legacy = legacyItineraryRedirects[params.slug];
  if (legacy) redirect(legacy);

  const itinerary = getItineraryBySlug(params.slug);
  if (itinerary) redirect(itinerary.sourceUrl);

  notFound();
}
