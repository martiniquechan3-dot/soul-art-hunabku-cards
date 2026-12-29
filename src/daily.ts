/** One random draw per device per local day, stored only on the device. */

const PREFIX = 'sah-daily-';

export function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function getTodaysDraw(now = new Date()): number | null {
  const v = Number(safeGet(PREFIX + todayKey(now)));
  return Number.isInteger(v) && v >= 1 && v <= 260 ? v : null;
}

export function drawToday(now = new Date()): number {
  const existing = getTodaysDraw(now);
  if (existing) return existing;
  return storeNewDraw(now, null);
}

/** 「重新靜心」: replaces today's card with a different Kin after another long-press. */
export function redrawToday(now = new Date()): number {
  return storeNewDraw(now, getTodaysDraw(now));
}

function storeNewDraw(now: Date, avoid: number | null): number {
  const buf = new Uint32Array(1);
  let kin: number;
  do {
    crypto.getRandomValues(buf);
    kin = (buf[0] % 260) + 1;
  } while (kin === avoid);
  try {
    // Clean up older days, keep storage tidy.
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) localStorage.removeItem(k);
    }
    localStorage.setItem(PREFIX + todayKey(now), String(kin));
  } catch {
    /* private mode: still works for this session */
  }
  return kin;
}

const BIRTHDAY_KEY = 'sah-birthday';

export function rememberBirthday(y: number, m: number, d: number, leapHalf?: 'am' | 'pm') {
  try {
    localStorage.setItem(BIRTHDAY_KEY, JSON.stringify(leapHalf ? [y, m, d, leapHalf] : [y, m, d]));
  } catch {
    /* ignore */
  }
}

export function recallBirthday(): [number, number, number, ('am' | 'pm')?] | null {
  try {
    const v = JSON.parse(safeGet(BIRTHDAY_KEY) ?? 'null');
    if (!Array.isArray(v) || (v.length !== 3 && v.length !== 4)) return null;
    const half = v[3] === 'am' || v[3] === 'pm' ? v[3] : undefined;
    return [Number(v[0]), Number(v[1]), Number(v[2]), half];
  } catch {
    return null;
  }
}
