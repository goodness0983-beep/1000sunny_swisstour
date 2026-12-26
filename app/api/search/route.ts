import { NextRequest, NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/blog";
import { guideSections } from "@/lib/guide";
import { itineraries } from "@/lib/itineraries";
import { legacyItineraryDetails } from "@/lib/legacy-itineraries";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  if (!q) return NextResponse.json({ results: [] });

  const articles = await getPublishedArticles();
  const results: {
    type: "article" | "itinerary" | "guide";
    typeLabel: string;
    title: string;
    description: string;
    url: string;
  }[] = [];

  for (const article of articles) {
    const haystack = `${article.title} ${article.excerpt} ${article.tags.join(" ")}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "article",
        typeLabel: "知識庫文章",
        title: article.title,
        description: article.excerpt,
        url: `/articles/${article.slug}`,
      });
    }
  }

  for (const itinerary of [...legacyItineraryDetails, ...itineraries]) {
    const haystack = `${itinerary.title} ${itinerary.summary} ${itinerary.suitFor}`.toLowerCase();
    if (!haystack.includes(q)) continue;
    const url = itinerary.schedule.length
      ? `/itineraries/${itinerary.slug}`
      : itinerary.sourceUrl;
    if (results.some((item) => item.title === itinerary.title)) continue;
    results.push({
      type: "itinerary",
      typeLabel: "旅遊行程",
      title: itinerary.title,
      description: itinerary.summary,
      url,
    });
  }

  for (const section of guideSections) {
    const haystack = `${section.title} ${section.paragraphs.join(" ")}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "guide",
        typeLabel: "瑞士旅遊懶人包",
        title: section.title,
        description: section.paragraphs[0],
        url: `/guide#${section.id}`,
      });
    }
  }

  return NextResponse.json({ results: results.slice(0, 12) });
}
