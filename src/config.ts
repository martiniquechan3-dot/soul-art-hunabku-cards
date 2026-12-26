/** Brand, contact links and call-to-action copy. Edit here to change wording or numbers. */

export const BRAND = {
  zh: '原心藝',
  mark: 'SAH',
  en: 'SOUL ART HUNABKU',
  handle: '@soul_art_hunabku',
  appTitle: '13月亮共時能量卡',
  appTitleEn: '13 Moon Synchronicity Cards',
};

export const LINKS = {
  whatsappNumber: '85292380839', // +852 9238 0839
  igProfile: 'https://www.instagram.com/soul_art_hunabku/',
  igDm: 'https://ig.me/m/soul_art_hunabku',
};

export interface Offer {
  id: 'journey' | 'merch';
  title: string;
  subtitle: string;
  sheetText: string;
  /** Pre-filled WhatsApp message; {kin} and {name} are replaced. */
  whatsappMessage: string;
  igLabel: string;
  igUrl: string;
}

export const OFFERS: Offer[] = [
  {
    id: 'journey',
    title: '《13月亮共時旅程》桌遊體驗小組',
    subtitle: '與一群人圍坐，用桌遊慢慢走進13月亮的節奏',
    sheetText: '想了解下一次小組的日期與內容？歡迎隨時問我們。',
    whatsappMessage: '你好！我在共時能量卡抽到 Kin {kin} {name}，想了解《13月亮共時旅程》桌遊體驗小組 🌿',
    igLabel: 'Instagram 私訊',
    igUrl: LINKS.igDm,
  },
  {
    id: 'merch',
    title: '20 款圖騰咕𠱸周邊',
    subtitle: '把屬於你的圖騰，溫柔地帶在身邊',
    sheetText: '想看看你的圖騰咕𠱸？可以到 IG 瀏覽，或直接問我們。',
    whatsappMessage: '你好！我的圖騰是 Kin {kin} {name}，想查詢圖騰咕𠱸周邊 🌿',
    igLabel: '瀏覽 Instagram 專頁',
    igUrl: LINKS.igProfile,
  },
];

export function whatsappUrl(message: string): string {
  return `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
