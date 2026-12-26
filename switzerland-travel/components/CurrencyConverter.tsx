"use client";

import { useState } from "react";

const CURRENCIES = [
  { code: "TWD", label: "新台幣" },
  { code: "CHF", label: "瑞士法郎" },
  { code: "EUR", label: "歐元" },
  { code: "USD", label: "美元" },
  { code: "JPY", label: "日圓" },
  { code: "CNY", label: "人民幣" },
  { code: "HKD", label: "港幣" },
  { code: "GBP", label: "英鎊" },
  { code: "AUD", label: "澳幣" },
  { code: "KRW", label: "韓元" },
  { code: "THB", label: "泰銖" },
];

export default function CurrencyConverter({
  rates,
}: {
  rates: Record<string, number>;
}) {
  const table = { TWD: 1, ...rates };
  const [from, setFrom] = useState("TWD");
  const [amount, setAmount] = useState("10000");
  const value = parseFloat(amount);
  const valid = Number.isFinite(value);
  const fromRate = table[from as keyof typeof table];

  function convert(code: string) {
    if (!valid || !fromRate) return "—";
    const toRate = table[code as keyof typeof table];
    if (!toRate) return "—";
    const digits = code === "JPY" || code === "KRW" ? 0 : 2;
    return (value / fromRate * toRate).toLocaleString("zh-TW", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  const others = CURRENCIES.filter((item) => item.code !== from);
  const fromLabel = CURRENCIES.find((item) => item.code === from)?.label ?? from;

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="from-currency" className="block font-mono text-[11px] text-ink/50">
            我手上的幣別
          </label>
          <select
            id="from-currency"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="focus-ring mt-1 rounded-sm border border-stone/60 bg-white px-3 py-2.5 text-sm font-semibold text-ink"
          >
            {CURRENCIES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}（{item.code}）
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="amount-input" className="block font-mono text-[11px] text-ink/50">
            輸入 {fromLabel} 金額
          </label>
          <input
            id="amount-input"
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="focus-ring mt-1 w-full max-w-[220px] rounded-sm border border-stone/60 bg-white px-3 py-2.5 font-display text-lg font-semibold text-rail"
          />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {others.slice(0, 2).map((item) => (
          <div key={item.code} className="rounded-md border border-rail/30 bg-rail/5 p-4">
            <p className="font-mono text-[11px] text-ink/50">
              {item.label} · {item.code}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">{convert(item.code)}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {others.slice(2).map((item) => (
          <div key={item.code} className="rounded-sm border border-stone/60 bg-white/50 p-3">
            <p className="font-mono text-[10px] text-ink/45">
              {item.label} · {item.code}
            </p>
            <p className="mt-1 font-display text-base font-semibold text-ink">{convert(item.code)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
