import type { Metadata } from "next";
import Image from "next/image";
import LineCTA from "@/components/LineCTA";
import { galleryImages } from "@/lib/gallery";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "瑞士旅遊照片集｜旅客鏡頭下的瑞士",
  description: "旅客鏡頭下的瑞士美景。為了保護每一位旅客的隱私，這裡只分享風景與背影照片，不放清楚可辨識的人臉照片。",
  alternates: { canonical: `${siteConfig.url}/gallery` },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Gallery</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">瑞士旅遊照片集</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        旅客鏡頭下的瑞士美景。為了保護每一位旅客的隱私，這裡只分享風景與背影照片，不放清楚可辨識的人臉照片。
      </p>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {galleryImages.map((image) => (
          <figure
            key={image.src}
            className="mb-4 break-inside-avoid overflow-hidden rounded-md border border-stone/60 bg-white/50"
          >
            <div className="relative">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute bottom-2 right-2 z-10 flex items-center rounded-full bg-paper/92 px-2 py-1 shadow-sm">
                <img src="/logo.png" alt="瑞士旅遊專賣店" className="h-3 w-auto sm:h-3.5" />
              </div>
            </div>
            <figcaption className="px-3 py-2 text-[12px] text-ink/60">{image.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-16">
        <LineCTA
          title="想拍出屬於你自己的瑞士美照嗎？"
          description="加入官方 LINE，告訴我們假期天數與想拍的風景，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
