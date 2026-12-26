import type { Metadata } from "next";
import Link from "next/link";
import LineCTA from "@/components/LineCTA";
import CurrencyConverter from "@/components/CurrencyConverter";
import { siteConfig } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "瑞士法郎換算器｜多幣別即時匯率、天氣、官方資源總整理",
  description:
    "出發前後都用得到的官方資源整理：匯率、天氣、交通時刻與旅遊局官網，資料來源以官方或權威網站為主。",
  alternates: { canonical: `${siteConfig.url}/travel-info` },
};

const resources = [
  {
    title: "瑞士國家旅遊局（MySwitzerland）",
    href: "https://www.myswitzerland.com/zh-hant/",
    description: "瑞士官方旅遊局網站，景點介紹、活動資訊與官方旅遊建議。",
  },
  {
    title: "瑞士國鐵時刻查詢（SBB）",
    href: "https://www.sbb.ch/en",
    description: "官方火車、公車、遊船時刻表查詢，規劃交通銜接最準確的資料來源。",
  },
  {
    title: "瑞士即時天氣預報",
    href: "https://www.myswitzerland.com/zh-hant/planning/weather-climate/forecast-for-switzerland/",
    description: "出發前、行程中都建議查一下，山區天氣變化快，直接影響纜車與健行安排。",
  },
  {
    title: "台灣銀行牌告匯率（瑞士法郎 CHF）",
    href: "https://rate.bot.com.tw/xrt?Lang=zh-tw&redirect=true",
    description: "出發前兌換現金、抓預算時的即時參考匯率。",
  },
  {
    title: "Swiss Travel Pass 官方網站",
    href: "https://www.swisstravelpass.com/",
    description: "瑞士旅行通行證官方票種、票價與使用規則的第一手資訊。",
  },
];

async function getRates(): Promise<Record<string, number>> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/TWD", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return {};
    const data = await res.json();
    return data?.rates && typeof data.rates === "object" ? data.rates : {};
  } catch {
    return {};
  }
}

export default async function TravelInfoPage() {
  const rates = await getRates();
  const chf = rates.CHF;
  const twdPerChf = chf ? (1 / chf).toFixed(2) : null;

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Travel Info</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        瑞士旅遊實用資訊
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">
        出發前後都用得到的官方資源整理：匯率、天氣、交通時刻與旅遊局官網，資料來源以官方或權威網站為主，方便你快速確認、不用自己到處找。
      </p>

      <section className="mt-10 border border-stone/60 bg-white/50 p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Live Exchange Rate</p>
        <h2 className="mt-2 font-display text-xl font-semibold text-ink">多幣別即時匯率換算器</h2>
        {twdPerChf && (
          <p className="mt-3 font-mono text-[13px] text-ink/60">1 CHF ≈ NT$ {twdPerChf}</p>
        )}
        <CurrencyConverter rates={rates} />
        <p className="mt-4 text-[12px] leading-relaxed text-ink/50">
          資料來源：exchangerate-api.com，僅供行前抓預算參考，實際兌換匯率請以銀行公告為準。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">官方資源連結</h2>
        <div className="mt-5 space-y-4">
          {resources.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring block border border-stone/60 bg-white/50 p-4 hover:border-rail"
            >
              <p className="font-display text-base font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{item.description}</p>
            </a>
          ))}
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-ink/60">
          以上皆為第三方官方或權威網站連結，內容與更新頻率由各網站自行維護，我們僅提供連結方便查詢，實際資訊請以各官方網站當下公告為準。想搭配景點與行程規劃一起看，也歡迎參考{" "}
          <Link href="/guide" className="text-rail hover:underline">
            瑞士旅遊懶人包
          </Link>
          。
        </p>
      </section>

      <div className="mt-16">
        <LineCTA
          title="查完資訊，還是想找人一起確認行程細節？"
          description="加入官方 LINE，告訴我們假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
