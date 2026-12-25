import type { Metadata } from "next";
import ItineraryCard from "@/components/ItineraryCard";
import LineCTA from "@/components/LineCTA";
import { itineraries } from "@/lib/itineraries";
import { officialJourneyUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "瑞士旅遊行程總覽｜10天、12天、13天、14天、18天團體行程與直客價",
  description:
    "瑞士旅遊行程總覽：列出 10 天、12 天、13 天、14 天與 18 天瑞士團體行程與直客價，並連回瑞士官網各行程頁。",
  alternates: { canonical: `${siteConfig.url}/itineraries` },
};

export default function ItinerariesPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
        Itineraries
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        瑞士旅遊行程總覽
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        目前可報名的瑞士團體行程有 10 天、12 天、13 天、14 天與 18 天。以下直客價依出發日期不同，實際出發日與價格以瑞士官網行程頁為準。
        想一次比較全部天數，也可以直接看
        <a
          href={officialJourneyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-rail hover:underline"
        >
          瑞士官網行程總覽
        </a>
        。
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {itineraries.map((itinerary) => (
          <ItineraryCard key={itinerary.slug} itinerary={itinerary} />
        ))}
      </div>

      <div className="mt-16">
        <LineCTA
          title="還不確定要看哪一團？"
          description="加官方 LINE，告訴我們你的假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
