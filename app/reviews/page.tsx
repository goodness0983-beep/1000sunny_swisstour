import type { Metadata } from "next";
import LineCTA from "@/components/LineCTA";
import { googleReviewSummary, reviews } from "@/lib/reviews";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "旅客評價｜真實 Google 評論，瑞士旅遊專賣店",
  description: "以下評論真實摘錄自 Google 商家評論，歡迎點進去 Google 地圖核對。",
  alternates: { canonical: `${siteConfig.url}/reviews` },
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Reviews</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">旅客評價</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">
        以下評論真實摘錄自 Google 商家評論，歡迎點進去 Google 地圖核對。
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="border border-stone/60 bg-white/50 p-4">
          <p className="font-display text-3xl font-semibold text-rail">{googleReviewSummary.rating}</p>
          <p className="mt-1 text-[12px] text-ink/55">綜合 Google 評分</p>
        </div>
        <div className="border border-stone/60 bg-white/50 p-4">
          <p className="font-display text-3xl font-semibold text-ink">{googleReviewSummary.reviewCount}</p>
          <p className="mt-1 text-[12px] text-ink/55">則 Google 評論</p>
        </div>
        <div className="border border-stone/60 bg-white/50 p-4">
          <p className="font-display text-3xl font-semibold text-ink">{googleReviewSummary.profileCount}</p>
          <p className="mt-1 text-[12px] text-ink/55">個 Google 商家檔案</p>
        </div>
      </div>

      <div className="mt-10 space-y-5">
        {reviews.map((review) => (
          <article key={review.name} className="border border-stone/60 bg-white/50 p-5">
            <p className="font-display text-base font-semibold text-ink">{review.name}</p>
            <p className="mt-1 font-mono text-[11px] text-glacier">{review.source}</p>
            <p className="mt-3 text-[15px] leading-8 text-ink/85">{review.text}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-sm leading-relaxed text-ink/65">
        原始評論可到 Google 地圖查證：
        {googleReviewSummary.maps.map((item, index) => (
          <span key={item.href}>
            {index > 0 ? "、" : ""}
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-rail hover:underline">
              {item.label}
            </a>
          </span>
        ))}
      </p>

      <div className="mt-16">
        <LineCTA
          title="想成為下一位留下好評價的旅客？"
          description="加入官方 LINE，告訴我們假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
