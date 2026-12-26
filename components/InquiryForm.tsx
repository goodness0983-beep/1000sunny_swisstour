"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { lineConfig } from "@/lib/seo";
import LineIcon from "./LineIcon";

type Status = "idle" | "loading" | "success" | "error";

const MONTHS = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
  "還沒決定",
];

const TRIP_DAYS = ["10天", "12天", "13天", "14天", "18天"];

const fieldClass =
  "focus-ring w-full rounded-sm border border-paper/25 bg-transparent px-3 py-2.5 text-sm text-paper placeholder:text-paper/40";
const selectClass = `${fieldClass} [&>option]:text-ink`;

export default function InquiryForm({
  itinerarySlug,
}: {
  itinerarySlug?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [month, setMonth] = useState("");
  const [partySize, setPartySize] = useState("");
  const [tripDays, setTripDays] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const pathname = usePathname();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          interested_itinerary: itinerarySlug,
          path: pathname,
          preferred_month: month,
          party_size: partySize,
          trip_days: tripDays,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "送出失敗，請稍後再試");
        return;
      }
      setStatus("success");
      setMessage(data.message || "已收到你的資訊！");
    } catch {
      setStatus("error");
      setMessage("網路連線發生問題，請稍後再試");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md border border-glacier/40 bg-glacier/10 p-5">
        <p className="font-display text-base font-semibold text-paper">已收到你的資訊！</p>
        <p className="mt-2 text-sm leading-relaxed text-paper/75">
          我們會依照你填寫的需求，在 1 個工作天內用 Email 回覆合適的行程與報價。
          想更快收到回覆？歡迎直接加 LINE 好友，真人顧問馬上跟你聊。
        </p>
        <a
          href={lineConfig.addFriendUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-4 inline-flex items-center gap-2 rounded-full bg-line px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <LineIcon className="h-4 w-4" />
          加入 LINE 好友：{lineConfig.displayName}
        </a>
        <button
          type="button"
          onClick={() => {
            setName("");
            setPhone("");
            setEmail("");
            setMonth("");
            setPartySize("");
            setTripDays("");
            setStatus("idle");
            setMessage("");
          }}
          className="focus-ring mt-3 block font-mono text-[12px] text-paper/50 underline hover:text-paper/80"
        >
          填寫另一筆需求
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <p className="text-sm leading-relaxed text-paper/80">
        瑞士不同天數、季節與航空，團費會有差異。
        <br />
        留下大名與聯絡方式，告訴我們：① 想去幾月　② 幾位　③ 想玩幾天
        <br />
        我們會在 1 個工作天內幫你找到目前適合的團體行程。
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="sr-only">
            姓名
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            placeholder="您的稱呼"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="inquiry-phone" className="sr-only">
            聯絡電話
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            inputMode="tel"
            placeholder="聯絡電話（方便的話）"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div>
          <label htmlFor="inquiry-month" className="sr-only">
            想去幾月
          </label>
          <select
            id="inquiry-month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className={selectClass}
          >
            <option value="">① 想去幾月</option>
            {MONTHS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inquiry-party-size" className="sr-only">
            幾位
          </label>
          <input
            id="inquiry-party-size"
            type="text"
            inputMode="numeric"
            placeholder="② 幾位"
            value={partySize}
            onChange={(e) => setPartySize(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="inquiry-days" className="sr-only">
            想玩幾天
          </label>
          <select
            id="inquiry-days"
            value={tripDays}
            onChange={(e) => setTripDays(e.target.value)}
            className={selectClass}
          >
            <option value="">③ 想玩幾天</option>
            {TRIP_DAYS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="inquiry-email" className="sr-only">
            電子郵件地址
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            placeholder="你的電子郵件"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="focus-ring shrink-0 rounded-sm bg-rail px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "loading" ? "送出中…" : "幫我找適合的團"}
        </button>
      </div>
      {message && status === "error" && (
        <p role="status" className="text-sm font-semibold text-rail">
          {message}
        </p>
      )}
    </form>
  );
}
