import type { Metadata } from "next";
import LineCTA from "@/components/LineCTA";
import VideoPlayer from "@/components/VideoPlayer";
import { featuredVideos, shortVideos } from "@/lib/videos";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "瑞士旅遊影片｜行程介紹與旅遊小知識",
  description:
    "用影片更直覺地認識瑞士旅遊行程與服務，包含行程介紹、說明會回顧與出發前的旅遊小知識。",
  alternates: { canonical: `${siteConfig.url}/videos` },
};

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Videos</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        瑞士旅遊影片
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        用影片更直覺地認識我們的瑞士旅遊行程與服務，包含行程介紹、說明會回顧與出發前的旅遊小知識。
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {featuredVideos.map((video) => (
          <article key={video.id}>
            <VideoPlayer id={video.id} title={video.title} />
            <h2 className="mt-3 font-display text-lg font-semibold text-ink">{video.title}</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{video.description}</p>
          </article>
        ))}
      </div>

      <section className="mt-16">
        <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Quick Tips</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink">瑞士旅遊小知識 Shorts</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shortVideos.map((video) => (
            <article key={video.id}>
              <VideoPlayer id={video.id} title={video.title} vertical />
              <h3 className="mt-3 font-display text-base font-semibold text-ink">{video.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{video.description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <LineCTA
          title="看完影片，想直接聊聊行程細節？"
          description="加入官方 LINE，告訴我們假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
