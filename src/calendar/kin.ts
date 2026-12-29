/**
 * 13 Moon / Dreamspell calendar engine.
 *
 * Reference point: 26 July 1987 = Kin 34 (White Galactic Wizard).
 * Leap days (Feb 29) are "0.0.Hunab Ku" days outside the 260-Kin count; per
 * the Foundation for the Law of Time, births before 12:00 noon local time use
 * Feb 28 and births from 12:00 noon onward use Mar 1.
 */
import { SEALS, TONES, type Seal, type Tone } from '../data/meta';

const REF = { y: 1987, m: 7, d: 26, kin: 34 };
const CUM_DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

export type LeapHalf = 'am' | 'pm';

export interface KinInfo {
  kin: number; // 1..260
  seal: Seal;
  tone: Tone;
  nameZh: string;
  nameEn: string;
}

export interface Oracle {
  destiny: KinInfo;
  guide: KinInfo;
  analog: KinInfo;
  antipode: KinInfo;
  occult: KinInfo;
}

export interface FullReading extends Oracle {
  wavespell: { number: number; seal: Seal; kin: KinInfo };
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Day number that ignores leap days; Feb 29 maps onto Feb 28 ('am') or Mar 1 ('pm'). */
function noLeapDayNumber(y: number, m: number, d: number, leapHalf: LeapHalf = 'am'): number {
  if (m === 2 && d === 29) {
    return leapHalf === 'pm' ? y * 365 + CUM_DAYS[2] + 1 : y * 365 + CUM_DAYS[1] + 28;
  }
  return y * 365 + CUM_DAYS[m - 1] + d;
}

export function isValidDate(y: number, m: number, d: number): boolean {
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return false;
  if (m < 1 || m > 12 || d < 1) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isLeapDay(y: number, m: number, d: number): boolean {
  return m === 2 && d === 29 && isValidDate(y, m, d);
}

export function kinFromDate(y: number, m: number, d: number, leapHalf: LeapHalf = 'am'): number {
  if (!isValidDate(y, m, d)) throw new Error(`Invalid date ${y}-${m}-${d}`);
  const diff = noLeapDayNumber(y, m, d, leapHalf) - noLeapDayNumber(REF.y, REF.m, REF.d);
  return mod(REF.kin - 1 + diff, 260) + 1;
}

export const sealOf = (kin: number) => mod(kin - 1, 20) + 1; // 1..20 (20 = Yellow Sun)
export const toneOf = (kin: number) => mod(kin - 1, 13) + 1; // 1..13

/** Kin with the given seal (1..20) and tone (1..13). */
export function kinFrom(seal: number, tone: number): number {
  for (let k = 1; k <= 260; k++) if (sealOf(k) === seal && toneOf(k) === tone) return k;
  throw new Error('unreachable');
}

export function kinInfo(kin: number): KinInfo {
  const seal = SEALS[sealOf(kin) - 1];
  const tone = TONES[toneOf(kin) - 1];
  return {
    kin,
    seal,
    tone,
    nameZh: `${seal.colorZh}${tone.zh}之${seal.shortZh}`,
    nameEn: `${seal.colorEn} ${tone.en} ${seal.en}`,
  };
}

const wrapSeal = (n: number) => mod(n - 1, 20) + 1;

export function oracle(kin: number): Oracle {
  const s = sealOf(kin);
  const t = toneOf(kin);
  // Guide: same colour family, offset determined by tone.
  const guideOffset = [0, 12, 4, 16, 8][(t - 1) % 5];
  return {
    destiny: kinInfo(kin),
    guide: kinInfo(kinFrom(wrapSeal(s + guideOffset), t)),
    analog: kinInfo(kinFrom(wrapSeal(19 - s), t)),
    antipode: kinInfo(kinFrom(wrapSeal(s + 10), t)),
    occult: kinInfo(kinFrom(wrapSeal(21 - s), 14 - t)),
  };
}

export function fullReading(kin: number): FullReading {
  const startKin = kin - (toneOf(kin) - 1);
  return {
    ...oracle(kin),
    wavespell: {
      number: Math.floor((startKin - 1) / 13) + 1,
      seal: SEALS[sealOf(startKin) - 1],
      kin: kinInfo(startKin),
    },
  };
}
