import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getItineraryBySlug,
  legacyItineraryRedirects,
} from "@/lib/itineraries";
import { legacyItineraryDetails } from "@/lib/legacy-itineraries";
import LineCTA from "@/components/LineCTA";
import InquiryForm from "@/components/InquiryForm";
import { siteConfig } from "@/lib/seo";

export function generateStaticParams() {
  return [
    ...Object.keys(legacyItineraryRedirects).map((slug) => ({ slug })),
    ...legacyItineraryDetails.map((item) => ({ slug: item.slug })),
  ];
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const itinerary = getItineraryBySlug(params.slug);
  if (!itinerary || itinerary.schedule.length === 0) return {};
  const url = `${siteConfig.url}/itineraries/${itinerary.slug}`;
  const title = `${itinerary.title}｜${itinerary.days}天瑞士旅遊行程規劃`;
  return {
    title,
    description: itinerary.summary,
    alternates: { canonical: url },
  };
}

export default function ItineraryPage({
  params,
}: {
  params: { slug: string };
}) {
  const redirected = legacyItineraryRedirects[params.slug];
  if (redirected) redirect(redirected);

  const itinerary = getItineraryBySlug(params.slug);
  if (!itinerary) notFound();
  if (itinerary.schedule.length === 0) redirect(itinerary.sourceUrl);

  return (
    <article className="mx-auto max-w-2xl px-5 py-16">
      <nav aria-label="麵包屑" className="font-mono text-[11px] text-ink/45">
        <Link href="/" className="focus-ring hover:text-rail">首頁</Link>
        <span className="mx-1.5">/</span>
        <Link href="/itineraries" className="focus-ring hover:text-rail">旅遊行程</Link>
      </nav>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-glacier">
        {itinerary.theme} · {itinerary.days} 天
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl">
        {itinerary.title}
      </h1>
      {itinerary.image && (
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-md border border-stone/60">
          <Image
            src={itinerary.image}
            alt={itinerary.title}
            fill
            className="object-cover"
            sizes="(min-width: 672px) 672px, 100vw"
          />
        </div>
      )}
      <p className="mt-4 text-[15px] leading-8 text-ink/80">{itinerary.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-ink/50">
        <span>適合對象：{itinerary.suitFor}</span>
        <span className="font-semibold text-rail">{itinerary.priceFrom}</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {itinerary.highlights.map((highlight) => (
          <span
            key={highlight}
            className="rounded-full border border-stone/60 px-3 py-1 text-[12px] text-ink/70"
          >
            {highlight}
          </span>
        ))}
      </div>

      <div className="mt-6">
        <LineCTA compact />
      </div>

      <h2 className="mt-12 font-display text-xl font-semibold text-ink">每日行程規劃</h2>
      <ol className="relative mt-6 space-y-8 border-l border-stone/60 pl-6">
        {itinerary.schedule.map((day) => (
          <li key={day.day} className="relative">
            <span
              aria-hidden
              className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-rail font-mono text-[10px] font-bold text-paper"
            >
              {day.day}
            </span>
            <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
              Day {day.day}
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-ink">{day.title}</h3>
            <p className="mt-1 text-[14px] leading-7 text-ink/75">{day.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 rounded-md border border-stone/60 bg-white/50 p-6">
        <h2 className="font-display text-lg font-semibold text-ink">
          想預約這條行程或進一步比較？
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-ink/65">
          留下 Email，我們會將 {itinerary.title} 的詳細報價與注意事項寄給你；
          也歡迎直接加 LINE 好友，馬上跟真人顧問聊聊細節。
        </p>
        <div className="mt-4 rounded-md bg-slate p-4">
          <InquiryForm itinerarySlug={itinerary.slug} />
        </div>
        <a
          href={itinerary.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-4 inline-block font-mono text-[12px] text-rail hover:underline"
        >
          查看官網出團日期、航班與直客價
        </a>
      </div>
    </article>
  );
}
