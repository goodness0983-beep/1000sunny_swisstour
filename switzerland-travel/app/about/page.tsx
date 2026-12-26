import type { Metadata } from "next";
import LineCTA from "@/components/LineCTA";
import { companyInfo, lineConfig } from "@/lib/seo";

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
          我們講究服務品質與專業精神，由資深旅遊達人規劃為您領路，提供迅速、正確、專業、
          有溫度的服務。團隊會針對市場上的方案逐一比較，挑選高 CP 值的安排，並依照不同年齡層、
          不同同行人數的旅客需求協助比較，搭配輪班的服務團隊，隨時回應你的問題。
        </p>
        <p>
          實際出發日與直客價以瑞士官網行程頁為準。出發前，我們建議加入 LINE 好友，
          讓真人顧問依照你的天數、預算、同行人數與偏好，協助比較適合的團體行程。
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">專業團隊</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-8 text-ink/85">
          <p>
            資深領隊 Flora 姐擁有多年帶團與行程執行經驗，熟悉瑞士各地景觀鐵道與山區行程的實際操作眉角；
            另有專業客服團隊負責報名與諮詢，確保每一位旅客從諮詢到出發都有人隨時對應。
          </p>
          <p>
            {companyInfo.agentTitle}：{companyInfo.agentName}
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">聯絡與登記資訊</h2>
        <div className="mt-4 space-y-2 text-[15px] leading-8 text-ink/85">
          <p>
            {companyInfo.companyName}　{companyInfo.companyType}
          </p>
          <p>地址：{companyInfo.address}</p>
          <p>
            代表人：{companyInfo.representative}　觀光署註冊編號：{companyInfo.travelBureauNo}
            　品保協會：{companyInfo.qualityAssuranceNo}
          </p>
          <p>
            報名諮詢專線：{companyInfo.bookingPhone}　公司代表號：{companyInfo.mainPhone}
            　傳真：{companyInfo.fax}
          </p>
          <p>電子信箱：{companyInfo.email}</p>
          <p>
            LINE 官方帳號：{lineConfig.displayName}
            <br />
            LINE ID：{lineConfig.lineId}
          </p>
        </div>
      </section>

      <div className="mt-12">
        <LineCTA />
      </div>
    </div>
  );
}
