export type OfficialTour = {
  days: 10 | 12 | 13 | 14 | 18;
  title: string;
  priceFrom: string;
  summary: string;
  suitFor: string;
  officialUrl: string;
};

// 直客價與網址依 2026-12-26 瑞士官網行程總覽與各行程頁核對結果。
export const officialTours: OfficialTour[] = [
  {
    days: 10,
    title: "10天三大名峰鐵道精選",
    priceFrom: "NT$99,900 起",
    summary:
      "中國國際航空經上海轉機，需有效台胞證。安排少女峰、馬特洪峰、白朗峰與三大景觀列車。99,900 為 2027 年 11–12 月出發日。",
    suitFor: "預算優先、第一次去瑞士，想一次看到三大名峰與三大景觀列車",
    officialUrl: "https://switzerland-travel.tw/journey/10days/swiss-10days-railway-peaks/",
  },
  {
    days: 10,
    title: "10天法瑞德酒鄉美學",
    priceFrom: "NT$119,900 起",
    summary:
      "長榮直飛、巴黎進出。走訪蘭斯香檳酒莊、史特拉斯堡、科爾瑪，瑞士段以琉森、伯恩與皮拉圖斯山為主。",
    suitFor: "喜歡品酒，想一次走訪法國、德國與瑞士",
    officialUrl: "https://switzerland-travel.tw/journey/10days/france-swiss-10days-wine-pilatus/",
  },
  {
    days: 10,
    title: "10天景觀列車名峰精華",
    priceFrom: "NT$128,900 起",
    summary:
      "長榮航空、米蘭進出。以黃金列車、冰河列車路線與伯連納景觀列車為主軸，走訪少女峰、白朗峰與馬特洪峰。",
    suitFor: "想搭長榮，並以三大景觀列車為主軸",
    officialUrl: "https://switzerland-travel.tw/journey/10days/swiss-10days-scenic-trains/",
  },
  {
    days: 10,
    title: "10天德瑞雙堡童話遊",
    priceFrom: "NT$138,000 起",
    summary:
      "長榮直飛、慕尼黑進出。同時安排德國新天鵝堡與瑞士少女峰、馬特洪峰，並走訪萊茵瀑布與琉森。",
    suitFor: "想同時看德國新天鵝堡與瑞士名峰",
    officialUrl: "https://switzerland-travel.tw/journey/10days/swiss-germany-10days-castle/",
  },
  {
    days: 10,
    title: "10天直飛三峰三景觀列車",
    priceFrom: "NT$138,900 起",
    summary:
      "長榮直飛、米蘭進出。三大名峰加三大景觀列車，全程無自理餐。",
    suitFor: "想搭長榮直飛，而且希望全程不用自己找餐廳",
    officialUrl: "https://switzerland-travel.tw/journey/10days/swiss-10days-three-peaks-trains/",
  },
  {
    days: 10,
    title: "10天直飛三峰雙列車饗宴",
    priceFrom: "NT$153,900 起",
    summary:
      "長榮直飛、米蘭進出。含米其林推薦餐，並安排阿萊奇冰河纜車、策馬特山城與盧森湖遊船。",
    suitFor: "重視餐食品質，想吃米其林推薦餐並看阿萊奇冰河",
    officialUrl: "https://switzerland-travel.tw/journey/10days/swiss-10days-three-peaks-michelin/",
  },
  {
    days: 12,
    title: "12天懸崖餐廳經典鐵道",
    priceFrom: "NT$169,900 起",
    summary:
      "長榮直飛、慕尼黑進出。安排黃金列車頭等艙，走訪懸崖餐廳 Aescher、少女峰與馬特洪峰。",
    suitFor: "想去懸崖餐廳，並搭黃金列車頭等艙",
    officialUrl: "https://switzerland-travel.tw/journey/12days/swiss-12days-aescher-classic-rail/",
  },
  {
    days: 12,
    title: "12天冬季德瑞銀雪交響曲",
    priceFrom: "NT$171,900 起",
    summary:
      "長榮直飛、慕尼黑進出。冬季限定，走訪雪景新天鵝堡、德瑞古城，並安排慕尼黑連泊兩晚。",
    suitFor: "冬季出發，想看雪景並走訪德瑞兩國古城",
    officialUrl: "https://switzerland-travel.tw/journey/12days/germany-swiss-12days-winter-snow/",
  },
  {
    days: 12,
    title: "12天冬季瑞士銀雪名峰遊",
    priceFrom: "NT$179,900 起",
    summary:
      "長榮直飛、米蘭進出。冬季限定，走訪馬特洪峰、白朗峰、少女峰與鐵力士山，並安排景觀鐵道。",
    suitFor: "冬季出發，想看瑞士銀雪名峰與景觀鐵道",
    officialUrl: "https://switzerland-travel.tw/journey/12days/swiss-12days-winter-snow-trains/",
  },
  {
    days: 12,
    title: "12天瑞士最美鐵道名峰遊",
    priceFrom: "NT$205,900 起",
    summary:
      "國泰航空經香港轉機、蘇黎世進出。策馬特鎮內連住兩晚、少女峰小鎮住兩晚，團費已含領隊與司機小費。",
    suitFor: "想住在策馬特鎮內，也想先知道小費是否已含",
    officialUrl: "https://switzerland-travel.tw/journey/12days/swiss-12days-trains-peaks/",
  },
  {
    days: 12,
    title: "12天雙山城連泊名峰列車",
    priceFrom: "NT$215,900 起",
    summary:
      "長榮直飛、米蘭進出。策馬特與少女峰區各連住兩晚，安排冰河列車、黃金列車與伯連納景觀鐵道。",
    suitFor: "不想每天換飯店，想在山城多住幾晚",
    officialUrl: "https://switzerland-travel.tw/journey/12days/swiss-12days-zermatt-jungfrau-twin-stay/",
  },
  {
    days: 13,
    title: "13天法瑞雙國浪漫之旅",
    priceFrom: "NT$167,900 起",
    summary:
      "長榮航空、巴黎進出。法國香檳區、阿爾薩斯加瑞士少女峰；官網註明瑞士約占五天。",
    suitFor: "想把法國和瑞士排在同一趟行程",
    officialUrl: "https://switzerland-travel.tw/journey/13days/france-swiss-13days-tour/",
  },
  {
    days: 13,
    title: "13天三大名峰冰河遊",
    priceFrom: "NT$179,900 起",
    summary:
      "長榮直飛、米蘭進出。安排阿雷奇冰河、懸崖餐廳，並在薩斯費與霞慕尼連住。",
    suitFor: "想看阿雷奇冰河與懸崖餐廳",
    officialUrl: "https://switzerland-travel.tw/journey/13days/swiss-13days-peaks-glacier/",
  },
  {
    days: 13,
    title: "13天高階純瑞策馬特連泊",
    priceFrom: "NT$220,900 起",
    summary:
      "國泰航空經香港轉機、米蘭進出。策馬特連泊兩晚、格林德瓦五星飯店，並安排黃金觀景列車頭等艙。",
    suitFor: "想住得更好，在策馬特連泊兩晚",
    officialUrl: "https://switzerland-travel.tw/journey/13days/swiss-13days-zermatt-twin-stay/",
  },
  {
    days: 14,
    title: "14天純瑞深度六大健行",
    priceFrom: "NT$219,900 起",
    summary:
      "國泰航空經香港轉機，蘇黎世進、米蘭出。六大健行，少女峰區、霞慕尼、策馬特各連泊兩晚。",
    suitFor: "喜歡健行，想在三大山城慢慢走",
    officialUrl: "https://switzerland-travel.tw/journey/14days/swiss-14days-pure-hiking/",
  },
  {
    days: 18,
    title: "18天瑞士純鐵道漫遊",
    priceFrom: "NT$264,000 起",
    summary:
      "長榮航空、米蘭進出。全程搭火車，走訪六大名峰、七大列車與十大小鎮。",
    suitFor: "想全程搭火車、慢慢走訪小鎮",
    officialUrl: "https://switzerland-travel.tw/journey/18days/18days-railways/",
  },
];

export const officialTourDurations = [10, 12, 13, 14, 18] as const;
