export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/guide/guide-hero.webp",
    alt: "旅人乘船眺望瑞士湖畔夕陽，手持瑞士國旗",
    caption: "湖畔夕陽",
    width: 794,
    height: 304,
  },
  {
    src: "/images/guide/guide-overview.webp",
    alt: "旅人站在瑞士高山觀景台，眺望阿爾卑斯山連綿雪峰，插著瑞士國旗",
    caption: "高山觀景台",
    width: 796,
    height: 304,
  },
  {
    src: "/images/guide/guide-best-season.webp",
    alt: "瑞士雪山湖畔景色，透過室內落地窗欣賞靜謐冬季風景",
    caption: "湖畔雪景",
    width: 794,
    height: 304,
  },
  {
    src: "/images/guide/guide-highlights.webp",
    alt: "瑞士策馬特小鎮與馬特洪峰景色，雪白山峰矗立於阿爾卑斯山間",
    caption: "策馬特．馬特洪峰",
    width: 1200,
    height: 630,
  },
  {
    src: "/images/articles/jungfraujoch.jpg",
    alt: "少女峰齒軌登山火車行駛於阿爾卑斯山坡，背景是覆蓋皚皚白雪的少女峰山群",
    caption: "少女峰齒軌列車",
    width: 900,
    height: 900,
  },
];
