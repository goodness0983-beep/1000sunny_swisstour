import { lineConfig } from "@/lib/seo";
import LineIcon from "./LineIcon";

export default function LineCTA({
  title = "想比較瑞士團體行程與直客價嗎？",
  description = "加入官方 LINE，告訴我們你的假期天數、同行人數與預算，我們幫你看看哪一團比較適合。",
  compact = false,
}: {
  title?: string;
  description?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-md border border-line/30 bg-line/5 ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className={`font-display font-semibold text-ink ${compact ? "text-base" : "text-lg"}`}>
            {title}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{description}</p>
          <p className="mt-1 font-mono text-[12px] text-ink/45">
            {lineConfig.displayName} · LINE ID：{lineConfig.lineId}
          </p>
        </div>
        <a
          href={lineConfig.addFriendUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring flex shrink-0 items-center gap-2 rounded-sm bg-line px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <LineIcon className="h-4 w-4" />
          加入好友
        </a>
      </div>
    </div>
  );
}
