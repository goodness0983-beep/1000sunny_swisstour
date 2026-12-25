import type { Metadata } from "next";
import LineCTA from "@/components/LineCTA";
import { lineConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "關於瑞士旅遊專賣店",
  description: "關於瑞士旅遊專賣店的服務理念，以及如何透過 LINE 詢問瑞士團體行程與直客價。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
        About Us
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        關於瑞士旅遊專賣店
      </h1>

      <div className="mt-8 space-y-5 text-[15px] leading-8 text-ink/85">
        <p>
          瑞士旅遊專賣店專注於瑞士團體旅遊的行程說明與報名諮詢，我們整理了瑞士旅遊的基礎知識、
          交通票券攻略，以及 10 天、12 天、13 天、14 天與 18 天團體行程，希望幫助每一位第一次規劃瑞士旅遊的人，
          更快找到適合自己的安排方向。
        </p>
        <p>
          實際出發日與直客價以瑞士官網行程頁為準。出發前，我們建議加入 LINE 好友，
          讓真人顧問依照你的天數、預算、同行人數與偏好，協助比較適合的團體行程。
        </p>
        <p>
          LINE 官方帳號：<strong>{lineConfig.displayName}</strong>
          <br />
          LINE ID：<strong>{lineConfig.lineId}</strong>
        </p>
      </div>

      <div className="mt-12">
        <LineCTA />
      </div>
    </div>
  );
}
