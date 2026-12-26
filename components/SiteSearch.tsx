"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type SearchResult = {
  type: "article" | "itinerary" | "guide";
  typeLabel: string;
  title: string;
  description: string;
  url: string;
};

const typeClass = {
  article: "bg-glacier/15 text-glacier",
  itinerary: "bg-rail/10 text-rail",
  guide: "bg-slate/10 text-slate",
};

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}`)
        .then((res) => res.json())
        .then((data) => setResults(Array.isArray(data.results) ? data.results : []))
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="搜尋網站內容"
        className="focus-ring flex items-center gap-1.5 rounded-full border border-stone/60 py-1.5 pl-3 pr-3.5 text-ink/70 transition-colors hover:border-rail hover:text-rail sm:pr-4"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className="font-mono text-[12px]">搜尋</span>
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-md border border-stone/60 bg-paper shadow-lg sm:w-96">
          <div className="flex items-center gap-2 border-b border-stone/60 px-4 py-3">
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋行程、文章、旅遊懶人包..."
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink/40 focus:outline-none"
            />
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {!query.trim() ? (
              <p className="p-4 text-[13px] text-ink/45">
                輸入關鍵字搜尋全站內容，例如「馬特洪峰」「簽證」。
              </p>
            ) : loading ? (
              <p className="p-4 text-[13px] text-ink/45">搜尋中...</p>
            ) : results.length === 0 ? (
              <p className="p-4 text-[13px] text-ink/45">
                找不到符合「{query}」的內容，換個關鍵字試試？
              </p>
            ) : (
              <ul className="divide-y divide-stone/40">
                {results.map((item) => (
                  <li key={`${item.type}-${item.url}`}>
                    <Link
                      href={item.url}
                      onClick={() => setOpen(false)}
                      className="focus-ring block px-4 py-3 hover:bg-stone/10"
                    >
                      <span className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] ${typeClass[item.type]}`}>
                        {item.typeLabel}
                      </span>
                      <p className="mt-1.5 font-display text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-[12px] text-ink/55">{item.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
