/** Static reference data for the 20 solar seals and 13 galactic tones. */

export interface Seal {
  num: number; // 1..20 (20 = Yellow Sun, Dreamspell code 0)
  zh: string; // full name, e.g. 藍手
  shortZh: string; // e.g. 手
  colorZh: '紅色' | '白色' | '藍色' | '黃色';
  colorEn: 'Red' | 'White' | 'Blue' | 'Yellow';
  en: string; // seal name without colour, e.g. Hand
  keywordsZh: string; // 行動・力量・本質
  keywordsEn: string;
  descZh: string; // one gentle line for the five-oracle cell
  descEn: string;
}

export interface Tone {
  num: number;
  zh: string;
  en: string;
  keywordsZh: string;
  keywordsEn: string;
  question: string; // the tone's reflective question
}

type SealRow = [string, string, Seal['colorZh'], string, string, string, string, string];

const SEAL_ROWS: SealRow[] = [
  ['紅龍', '龍', '紅色', 'Dragon', '滋養・誕生・存在', 'Nurtures · Birth · Being', '回到源頭，溫柔地滋養自己與他人。', 'Return to the source and nurture with tenderness.'],
  ['白風', '風', '白色', 'Wind', '溝通・靈性・呼吸', 'Communicates · Spirit · Breath', '讓呼吸帶出真心話，輕盈而清晰。', 'Let your breath carry honest words, light and clear.'],
  ['藍夜', '夜', '藍色', 'Night', '夢想・豐盛・直覺', 'Dreams · Abundance · Intuition', '在寧靜裡聆聽夢與直覺的低語。', 'Listen to the whispers of dreams and intuition.'],
  ['黃種子', '種子', '黃色', 'Seed', '目標・開花・覺察', 'Targets · Flowering · Awareness', '相信內在的種子，正等待合適時機開花。', 'Trust the seed within, waiting for its season to bloom.'],
  ['紅蛇', '蛇', '紅色', 'Serpent', '生存・生命力・本能', 'Survives · Life Force · Instinct', '感受身體的訊號，讓生命力自然流動。', 'Feel your body’s signals and let life force move.'],
  ['白世界橋', '世界橋', '白色', 'World-Bridger', '平衡・放下・機會', 'Equalizes · Death · Opportunity', '放下舊有的，為新的連結搭一道橋。', 'Release the old and build a bridge to the new.'],
  ['藍手', '手', '藍色', 'Hand', '知曉・成就・療癒', 'Knows · Accomplishment · Healing', '用雙手去創造、去療癒、去完成。', 'Create, heal and complete with your own hands.'],
  ['黃星星', '星星', '黃色', 'Star', '美化・優雅・藝術', 'Beautifies · Elegance · Art', '在平凡日子裡，看見並創造美。', 'See and create beauty in ordinary days.'],
  ['紅月', '月', '紅色', 'Moon', '淨化・宇宙之水・流動', 'Purifies · Universal Water · Flow', '像水一樣流動，讓情緒被溫柔洗滌。', 'Flow like water and let feelings be gently cleansed.'],
  ['白狗', '狗', '白色', 'Dog', '愛・心・忠誠', 'Loves · Heart · Loyalty', '以一顆忠誠的心，無條件地去愛。', 'Love with a loyal and open heart.'],
  ['藍猴', '猴', '藍色', 'Monkey', '玩樂・魔法・幻象', 'Plays · Magic · Illusion', '帶著童心遊戲，看穿認真背後的幻象。', 'Play with a childlike heart and see through illusion.'],
  ['黃人', '人', '黃色', 'Human', '影響・自由意志・智慧', 'Influences · Free Will · Wisdom', '用自由意志作出有智慧的選擇。', 'Choose wisely with your own free will.'],
  ['紅天行者', '天行者', '紅色', 'Skywalker', '探索・空間・覺醒', 'Explores · Space · Wakefulness', '保持清醒與好奇，探索更廣闊的空間。', 'Stay awake and curious, exploring wider space.'],
  ['白巫師', '巫師', '白色', 'Wizard', '迷人・永恆・接納', 'Enchants · Timelessness · Receptivity', '活在當下，以接納的心感受永恆。', 'Live in the now and receive the timeless.'],
  ['藍鷹', '鷹', '藍色', 'Eagle', '創造・視野・心智', 'Creates · Vision · Mind', '從更高處看見全景，創造你的願景。', 'See the whole picture from above and create your vision.'],
  ['黃戰士', '戰士', '黃色', 'Warrior', '質疑・智能・無畏', 'Questions · Intelligence · Fearlessness', '勇敢地提問，無畏地走自己的路。', 'Ask brave questions and walk your path fearlessly.'],
  ['紅地球', '地球', '紅色', 'Earth', '進化・導航・共時', 'Evolves · Navigation · Synchronicity', '跟隨共時的指引，與大地一同進化。', 'Follow synchronicity and evolve with the Earth.'],
  ['白鏡', '鏡', '白色', 'Mirror', '反映・無盡・秩序', 'Reflects · Endlessness · Order', '外在是內在的鏡子，誠實地照見自己。', 'The outer mirrors the inner; see yourself honestly.'],
  ['藍風暴', '風暴', '藍色', 'Storm', '催化・自我生成・能量', 'Catalyzes · Self-Generation · Energy', '擁抱改變的風暴，讓能量自我更新。', 'Embrace the storm of change and renew your energy.'],
  ['黃太陽', '太陽', '黃色', 'Sun', '啟蒙・宇宙之火・生命', 'Enlightens · Universal Fire · Life', '像太陽一樣，無條件地照亮與溫暖。', 'Like the sun, shine and warm without condition.'],
];

const COLOR_EN: Record<Seal['colorZh'], Seal['colorEn']> = {
  紅色: 'Red',
  白色: 'White',
  藍色: 'Blue',
  黃色: 'Yellow',
};

export const SEALS: Seal[] = SEAL_ROWS.map((r, i) => ({
  num: i + 1,
  zh: r[0],
  shortZh: r[1],
  colorZh: r[2],
  colorEn: COLOR_EN[r[2]],
  en: r[3],
  keywordsZh: r[4],
  keywordsEn: r[5],
  descZh: r[6],
  descEn: r[7],
}));

type ToneRow = [string, string, string, string, string];
const TONE_ROWS: ToneRow[] = [
  ['磁性', 'Magnetic', '統一・吸引・目的', 'Unify · Attract · Purpose', '我的目的是甚麼？'],
  ['月亮', 'Lunar', '極化・穩定・挑戰', 'Polarize · Stabilize · Challenge', '我面對的挑戰是甚麼？'],
  ['電力', 'Electric', '啟動・連結・服務', 'Activate · Bond · Service', '我如何以最好的方式服務？'],
  ['自我存在', 'Self-Existing', '定義・衡量・形式', 'Define · Measure · Form', '我的服務會以甚麼形式呈現？'],
  ['超頻', 'Overtone', '賦能・指揮・光芒', 'Empower · Command · Radiance', '我如何讓自己充滿力量？'],
  ['韻律', 'Rhythmic', '組織・平衡・平等', 'Organize · Balance · Equality', '我如何把平等延伸給他人？'],
  ['共振', 'Resonant', '通道・啟發・調頻', 'Channel · Inspire · Attunement', '我如何調頻，與更大的力量同步？'],
  ['銀河', 'Galactic', '和諧・示範・正直', 'Harmonize · Model · Integrity', '我是否活出自己所相信的？'],
  ['太陽', 'Solar', '脈動・實現・意圖', 'Pulse · Realize · Intention', '我如何實現我的意圖？'],
  ['行星', 'Planetary', '完善・顯化・成果', 'Perfect · Produce · Manifestation', '我如何讓所做的趨向圓滿？'],
  ['光譜', 'Spectral', '溶解・釋放・解放', 'Dissolve · Release · Liberation', '我可以釋放甚麼、放下甚麼？'],
  ['水晶', 'Crystal', '奉獻・普及・合作', 'Dedicate · Universalize · Cooperation', '我如何奉獻自己所有？'],
  ['宇宙', 'Cosmic', '持續・超越・臨在', 'Endure · Transcend · Presence', '我如何擴展喜悅與愛？'],
];

export const TONES: Tone[] = TONE_ROWS.map((r, i) => ({
  num: i + 1,
  zh: r[0],
  en: r[1],
  keywordsZh: r[2],
  keywordsEn: r[3],
  question: r[4],
}));

/** Five-oracle positions, gently explained. */
export const ORACLE_ROLES = {
  destiny: { zh: '主印記', en: 'Destiny', hint: '你的本質與核心能量' },
  guide: { zh: '指引', en: 'Guide', hint: '引領你前行的高我力量' },
  analog: { zh: '支持', en: 'Analog', hint: '像好朋友一樣支持你的能量' },
  antipode: { zh: '挑戰', en: 'Antipode', hint: '推動你成長的對立力量' },
  occult: { zh: '隱藏推動力', en: 'Occult', hint: '在背後默默推動你的潛能' },
} as const;
