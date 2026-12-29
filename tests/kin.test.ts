import { describe, expect, it } from 'vitest';
import { fullReading, isLeapDay, kinFromDate, kinInfo, oracle } from '../src/calendar/kin';

describe('kinFromDate', () => {
  it.each([
    [1987, 7, 26, 34], // reference: White Galactic Wizard
    [2012, 12, 21, 207], // famous date: Blue Crystal Hand
    [2013, 7, 26, 164], // Yellow Galactic Seed
    [2024, 7, 26, 19], // year of Blue Rhythmic Storm
    [2025, 7, 26, 124], // year of Yellow Resonant Seed
    [2026, 7, 26, 229], // year of Red Galactic Moon
  ])('%i-%i-%i → Kin %i', (y, m, d, kin) => {
    expect(kinFromDate(y, m, d)).toBe(kin);
  });

  it('advances by 105 every 26 July (365 mod 260)', () => {
    for (let y = 1930; y < 2030; y++) {
      const a = kinFromDate(y, 7, 26);
      const b = kinFromDate(y + 1, 7, 26);
      expect((b - a + 260) % 260).toBe(105);
    }
  });

  it('splits 29 Feb (0.0.Hunab Ku) at 12:00 noon: am → 28 Feb, pm → 1 Mar', () => {
    for (const y of [1960, 1984, 2000, 2024]) {
      expect(isLeapDay(y, 2, 29)).toBe(true);
      expect(kinFromDate(y, 2, 29, 'am')).toBe(kinFromDate(y, 2, 28));
      expect(kinFromDate(y, 2, 29)).toBe(kinFromDate(y, 2, 28));
      expect(kinFromDate(y, 2, 29, 'pm')).toBe(kinFromDate(y, 3, 1));
      expect(kinFromDate(y, 3, 1)).toBe((kinFromDate(y, 2, 28) % 260) + 1);
    }
    expect(isLeapDay(2023, 2, 29)).toBe(false);
    expect(isLeapDay(2024, 2, 28)).toBe(false);
  });

  it('rejects invalid dates', () => {
    expect(() => kinFromDate(2023, 2, 29)).toThrow();
    expect(() => kinFromDate(2024, 13, 1)).toThrow();
  });
});

describe('kinInfo names', () => {
  it('formats Chinese and English names', () => {
    expect(kinInfo(7).nameZh).toBe('藍色共振之手');
    expect(kinInfo(7).nameEn).toBe('Blue Resonant Hand');
    expect(kinInfo(207).nameZh).toBe('藍色水晶之手');
    expect(kinInfo(260).nameEn).toBe('Yellow Cosmic Sun');
    expect(kinInfo(4).nameZh).toBe('黃色自我存在之種子');
  });
});

describe('oracle', () => {
  it('Kin 207 Blue Crystal Hand', () => {
    const o = oracle(207);
    expect(o.guide.nameEn).toBe('Blue Crystal Storm');
    expect(o.analog.nameEn).toBe('Yellow Crystal Human');
    expect(o.antipode.nameEn).toBe('Red Crystal Earth');
    expect(o.occult.nameEn).toBe('White Lunar Wizard');
  });

  it('first kins of the Tzolkin have the known guides', () => {
    expect(oracle(1).guide.kin).toBe(1); // Red Dragon guides itself
    expect(oracle(2).guide.nameEn).toBe('White Lunar Wizard');
    expect(oracle(3).guide.nameEn).toBe('Blue Electric Hand');
    expect(oracle(4).guide.nameEn).toBe('Yellow Self-Existing Sun');
    expect(oracle(5).guide.nameEn).toBe('Red Overtone Skywalker');
  });

  it('holds structural rules for all 260 kins', () => {
    for (let k = 1; k <= 260; k++) {
      const o = oracle(k);
      expect(o.occult.kin).toBe(261 - k);
      expect(o.guide.seal.colorEn).toBe(o.destiny.seal.colorEn);
      expect(o.guide.tone.num).toBe(o.destiny.tone.num);
      expect(o.analog.tone.num).toBe(o.destiny.tone.num);
      expect(o.antipode.tone.num).toBe(o.destiny.tone.num);
      expect((o.destiny.seal.num + o.analog.seal.num) % 20).toBe(19);
    }
  });
});

describe('wavespell', () => {
  it('Kin 207 sits in wavespell 16, the Yellow Warrior wavespell (Kin 196–208)', () => {
    const r = fullReading(207);
    expect(r.wavespell.kin.kin).toBe(196);
    expect(r.wavespell.seal.zh).toBe('黃戰士');
    expect(r.wavespell.number).toBe(16);
  });
  it('Kin 1 starts wavespell 1 (Red Dragon)', () => {
    expect(fullReading(1).wavespell.seal.zh).toBe('紅龍');
    expect(fullReading(260).wavespell.number).toBe(20);
  });
});
