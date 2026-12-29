import { fullReading, isLeapDay, isValidDate, kinFromDate, type KinInfo, type LeapHalf } from '../calendar/kin';
import { BRAND, LINKS, OFFERS } from '../config';
import { drawToday, getTodaysDraw, recallBirthday, redrawToday, rememberBirthday } from '../daily';
import { ORACLE_ROLES } from '../data/meta';
import quotesJson from '../data/quotes.json';
import { glyphElement } from './glyphs';
import { CARD_BACK, EMBLEM, ICONS } from './icons';
import { openInfoSheet, openOfferSheet, openShare } from './overlays';

const QUOTES = quotesJson as Record<string, { zh: string; en: string }>;
export const quoteFor = (kin: number) => QUOTES[String(kin)];

export type Navigate = (hash: string, replace?: boolean) => void;

const logo = () => `
  <div class="logo" aria-label="${BRAND.zh} ${BRAND.mark} ${BRAND.en}">
    <div class="logo__row"><span class="logo__zh">${BRAND.zh}</span><span class="logo__mark">${BRAND.mark}</span></div>
    <span class="logo__en">${BRAND.en}</span>
  </div>`;

const topbar = (title: string, backId = 'nav-back') => `
  <header class="topbar">
    <button id="${backId}" class="icon-btn" type="button" aria-label="返回">${ICONS.back}</button>
    <div class="topbar__title"><span class="topbar__brand">${BRAND.en}</span><span class="topbar__name">${title}</span></div>
    <span></span>
  </header>`;

const badge = () =>
  `<img class="brand-badge" src="${import.meta.env.BASE_URL}logo-round.png" alt="${BRAND.zh} ${BRAND.mark} ${BRAND.en} 標誌" width="44" height="44" loading="lazy" />`;

const brandFooterLink = () =>
  `<a class="brand-foot-link" href="${LINKS.igProfile}" target="_blank" rel="noopener noreferrer" aria-label="前往 ${BRAND.en} Instagram 專頁（${BRAND.handle}）">${badge()}<span class="fine">© ${BRAND.zh} SAH · ${BRAND.en}</span></a>`;

const footer = () => `<footer class="site-foot">${brandFooterLink()}</footer>`;

const formatDate = (y: number, m: number, d: number) => `${y}年${m}月${d}日`;

/* ------------------------------------------------------------------ Home */

export function homeView(el: HTMLElement, go: Navigate) {
  el.innerHTML = `
    <section class="view home">
      <div class="home__hero">
        ${logo()}
        ${EMBLEM}
        <h1 class="home__title"><span>13月亮</span><span>共時能量卡</span></h1>
        <p class="home__en">${BRAND.appTitleEn}</p>
        <p class="home__tagline">遇見今天的宇宙印記</p>
      </div>
      <div class="home__actions">
        <button id="go-birthday" class="btn btn--primary" type="button">${ICONS.calendar} 輸入生日・查我的圖騰</button>
        <button id="go-draw" class="btn btn--ghost" type="button">${ICONS.cards} 直覺抽一張・今日指引卡</button>
      </div>
      <div class="home__foot">
        <button id="open-info" class="text-link" type="button">甚麼是13月亮曆？</button>
        ${brandFooterLink()}
      </div>
    </section>`;
  el.querySelector('#go-birthday')!.addEventListener('click', () => go('#/birthday'));
  el.querySelector('#go-draw')!.addEventListener('click', () => go('#/draw'));
  el.querySelector('#open-info')!.addEventListener('click', openInfoSheet);
}

/* -------------------------------------------------------------- Birthday */

export function birthdayView(el: HTMLElement, go: Navigate) {
  const thisYear = new Date().getFullYear();
  const remembered = recallBirthday();
  const initialLeap = Boolean(remembered && isLeapDay(remembered[0], remembered[1], remembered[2]));
  const opts = (from: number, to: number, sel: number | undefined, suffix: string) =>
    Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => (from > to ? from - i : from + i))
      .map((v) => `<option value="${v}" ${v === sel ? 'selected' : ''}>${v}${suffix}</option>`)
      .join('');

  el.innerHTML = `
    <section class="view">
      ${topbar('查我的圖騰')}
      <form class="form" id="bday-form" novalidate>
        <div class="form__intro">
          <h1>輸入你的生日</h1>
          <p>每一個生日，都對應一個獨特的能量印記</p>
        </div>
        <div class="date-row">
          <div class="field"><label for="bday-y">年</label>
            <select id="bday-y" class="select" required><option value="" disabled ${remembered ? '' : 'selected'}>年份</option>${opts(thisYear, 1920, remembered?.[0], '')}</select></div>
          <div class="field"><label for="bday-m">月</label>
            <select id="bday-m" class="select" required><option value="" disabled ${remembered ? '' : 'selected'}>月</option>${opts(1, 12, remembered?.[1], '月')}</select></div>
          <div class="field"><label for="bday-d">日</label>
            <select id="bday-d" class="select" required><option value="" disabled ${remembered ? '' : 'selected'}>日</option>${opts(1, 31, remembered?.[2], '日')}</select></div>
        </div>
        <div class="leap-box" id="leap-field" role="group" aria-labelledby="leap-title" ${initialLeap ? '' : 'hidden'}>
          <p class="leap-box__title" id="leap-title">✦ 2月29日（0.0.Hunab Ku）出生時段</p>
          <p class="leap-box__hint">依照13月亮曆官方規則，這天以當地時間中午 12:00 分界：</p>
          <div class="leap-box__opts">
            <label class="leap-opt">
              <input type="radio" name="bday-half" value="am" ${remembered?.[3] === 'am' ? 'checked' : ''} />
              <span class="leap-opt__card"><strong>中午 12:00 前</strong><small>上午・對齊 2月28日</small></span>
            </label>
            <label class="leap-opt">
              <input type="radio" name="bday-half" value="pm" ${remembered?.[3] === 'pm' ? 'checked' : ''} />
              <span class="leap-opt__card"><strong>中午 12:00 後</strong><small>下午・對齊 3月1日</small></span>
            </label>
          </div>
        </div>
        <p class="error" id="bday-error" role="alert"></p>
        <button id="bday-submit" class="btn btn--primary" type="submit">查看我的圖騰 ${ICONS.arrow}</button>
        <div class="note">${ICONS.info}<span>生日只會用來即時計算，不會被收集。<br>如於閏年 2月29日（0.0.Hunab Ku）出生，選取日期後會出現中午 12:00 前／後選項。</span></div>
      </form>
      ${footer()}
    </section>`;

  const ySel = el.querySelector<HTMLSelectElement>('#bday-y')!;
  const mSel = el.querySelector<HTMLSelectElement>('#bday-m')!;
  const dSel = el.querySelector<HTMLSelectElement>('#bday-d')!;
  const leapField = el.querySelector<HTMLElement>('#leap-field')!;
  const err = el.querySelector<HTMLElement>('#bday-error')!;

  const syncLeapField = () => {
    err.textContent = '';
    const y = Number(ySel.value);
    const m = Number(mSel.value);
    const d = Number(dSel.value);
    leapField.hidden = !(y && isLeapDay(y, m, d));
  };

  [ySel, mSel, dSel].forEach((s) => s.addEventListener('change', syncLeapField));
  leapField.addEventListener('change', () => {
    err.textContent = '';
  });

  el.querySelector('#nav-back')!.addEventListener('click', () => go('#/'));
  el.querySelector('#bday-form')!.addEventListener('submit', (e) => {
    e.preventDefault();
    const y = Number(ySel.value);
    const m = Number(mSel.value);
    const d = Number(dSel.value);
    if (!y || !m || !d) return void (err.textContent = '請選擇完整的年、月、日');
    if (!isValidDate(y, m, d)) return void (err.textContent = `${y}年${m}月沒有${d}日，請再檢查一下`);
    if (isLeapDay(y, m, d)) {
      const half = el.querySelector<HTMLInputElement>('input[name="bday-half"]:checked')?.value as LeapHalf | undefined;
      if (!half) {
        leapField.hidden = false;
        return void (err.textContent = '請選擇你是中午 12:00 前還是 12:00 後出生');
      }
      rememberBirthday(y, m, d, half);
      return go(`#/kin/${kinFromDate(y, m, d, half)}?d=${y}-${m}-${d}&t=${half}`);
    }
    rememberBirthday(y, m, d);
    go(`#/kin/${kinFromDate(y, m, d)}?d=${y}-${m}-${d}`);
  });
}

/* ------------------------------------------------------------------ Draw */

const HOLD_MS = 2200;

export function drawView(el: HTMLElement, go: Navigate, params = new URLSearchParams()) {
  const existing = getTodaysDraw();
  const redo = Boolean(existing && params.get('redo'));
  if (existing && !redo) return go(`#/today/${existing}?again=1`, true);

  const C = 2 * Math.PI * 48;
  el.innerHTML = `
    <section class="view draw">
      ${topbar(redo ? '重新靜心' : '靜心抽卡')}
      <p class="draw__hint">${redo ? '放下剛才的答案，再一次深呼吸<br>讓心安靜下來，重新注入意念' : '深呼吸，想著此刻心中的一個問題'}</p>
      <div class="stage" id="draw-stage" role="button" tabindex="0" aria-label="長按卡片注入意念，鬆手翻卡">
        <svg class="stage__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="track" cx="50" cy="50" r="48" fill="none" stroke-width="0.5"/>
          <circle class="progress" cx="50" cy="50" r="48" fill="none" stroke-width="0.8" stroke-linecap="round"
            stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 50 50)"/>
        </svg>
        <span class="ripple"></span><span class="ripple"></span><span class="ripple"></span>
        <div class="flip">
          <div class="face face--back">${CARD_BACK}</div>
          <div class="face face--front" id="draw-front"></div>
        </div>
      </div>
      <p class="draw__status" id="draw-status" aria-live="polite">長按卡片・注入意念</p>
      <p class="fine">${redo ? '新的一張會取代今天剛才那張' : '每天一張，屬於你今天的指引'}</p>
      ${footer()}
    </section>`;
  el.querySelector('#nav-back')!.addEventListener('click', () => go(redo ? `#/today/${existing}` : '#/', redo));

  const stage = el.querySelector<HTMLElement>('#draw-stage')!;
  const ring = el.querySelector<SVGCircleElement>('.progress')!;
  const status = el.querySelector<HTMLElement>('#draw-status')!;
  let start = 0;
  let raf = 0;
  let done = false;

  const setProgress = (p: number) => ring.setAttribute('stroke-dashoffset', String(C * (1 - p)));

  function tick(t: number) {
    const p = Math.min(1, (t - start) / HOLD_MS);
    ring.style.transition = 'none';
    setProgress(p);
    if (p >= 1) return complete();
    raf = requestAnimationFrame(tick);
  }

  function begin(e?: Event) {
    if (done) return;
    e?.preventDefault();
    stage.classList.add('is-holding');
    status.classList.remove('is-soft');
    status.textContent = '感受此刻的呼吸……';
    start = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  function release() {
    if (done || !stage.classList.contains('is-holding')) return;
    cancelAnimationFrame(raf);
    stage.classList.remove('is-holding');
    ring.style.transition = '';
    setProgress(0);
    status.classList.add('is-soft');
    status.textContent = '再停留多一會，讓意念慢慢注入';
  }

  function complete() {
    done = true;
    cancelAnimationFrame(raf);
    navigator.vibrate?.(30);
    const kin = redo ? redrawToday() : drawToday();
    const info = fullReading(kin).destiny;
    const front = el.querySelector<HTMLElement>('#draw-front')!;
    front.append(glyphElement(info.seal.num));
    front.insertAdjacentHTML('beforeend', `<span class="kin">KIN ${kin}</span><span class="name">${info.nameZh}</span>`);
    stage.classList.remove('is-holding');
    stage.classList.add('is-flipped');
    status.textContent = redo ? '新的指引出現了' : '你今天的指引出現了';
    setTimeout(() => go(`#/today/${kin}`, true), 1700);
  }

  stage.addEventListener('pointerdown', (e) => {
    stage.setPointerCapture?.(e.pointerId);
    begin(e);
  });
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('contextmenu', (e) => e.preventDefault());
  stage.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) begin(e);
  });
  stage.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') release();
  });
}

/* ---------------------------------------------------------------- Result */

function oracleCell(role: keyof typeof ORACLE_ROLES, info: KinInfo) {
  const cell = document.createElement('div');
  cell.className = `cross__cell cross__cell--${role}`;
  cell.style.gridArea = role;
  cell.append(glyphElement(info.seal.num));
  cell.insertAdjacentHTML('beforeend', `<b>${ORACLE_ROLES[role].zh}</b><span>${info.seal.zh}</span>`);
  return cell;
}

export function resultView(el: HTMLElement, go: Navigate, mode: 'kin' | 'today', kin: number, params: URLSearchParams) {
  const reading = fullReading(kin);
  const info = reading.destiny;
  const quote = quoteFor(kin);
  const now = new Date();
  const bday = params.get('d')?.split('-').map(Number);
  const todayStr = `${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()}`;
  const ownToday = mode === 'today' && getTodaysDraw() === kin;

  const half = params.get('t');
  const halfLabel =
    bday && bday.length === 3 && isLeapDay(bday[0], bday[1], bday[2])
      ? half === 'pm'
        ? '（中午12:00後）'
        : half === 'am'
          ? '（中午12:00前）'
          : ''
      : '';
  const title = mode === 'kin' ? '我的本命圖騰' : '今日共時指引';
  const label =
    mode === 'kin'
      ? bday && bday.length === 3 && isValidDate(bday[0], bday[1], bday[2])
        ? `生日 ${formatDate(bday[0], bday[1], bday[2])}${halfLabel}`
        : '本命圖騰'
      : `${formatDate(now.getFullYear(), now.getMonth() + 1, now.getDate())}・今日指引`;
  const shareLabel = mode === 'kin' ? '我的本命圖騰' : `今日共時指引 · ${todayStr}`;

  el.innerHTML = `
    <section class="view result">
      ${topbar(title)}
      <p class="result__label">${label}</p>
      <article class="kin-card" aria-labelledby="kin-name">
        <div id="kin-glyph"></div>
        <p class="kin-card__kin">KIN ${kin}</p>
        <h1 class="kin-card__name" id="kin-name">${info.nameZh}</h1>
        <p class="kin-card__en">${info.nameEn}</p>
        <p class="kin-card__keys">${info.seal.keywordsZh}</p>
        <div class="divider"><i></i></div>
        <p class="quote-zh">${quote.zh
          .split(/(?<=[，、；])/)
          .map((seg) => `<span class="seg">${seg}</span>`)
          .join('')}</p>
        <p class="quote-en">${quote.en}</p>
      </article>
      ${params.get('again') && ownToday ? '<p class="result__notice">今天已經抽過了，這是屬於你今天的指引 🌿<br>如果想換一張，可以按下面「重新靜心」。</p>' : ''}
      <div class="result__actions">
        <button id="open-share" class="btn btn--clay" type="button">${ICONS.download} 儲存分享圖・IG Story</button>
        ${ownToday ? '<button id="redraw-btn" class="btn btn--ghost" type="button">重新靜心・再長按換一張</button>' : ''}
      </div>
      <details class="details" id="oracle" ${mode === 'kin' ? '' : ''}>
        <summary><span>五力神諭<small>指引・支持・挑戰・隱藏推動力</small></span>${ICONS.chev.replace('<svg', '<svg class="chev"')}</summary>
        <div class="details__body">
          <div class="cross" id="oracle-cross"></div>
          <ul class="roles" id="oracle-roles"></ul>
          <div class="facts">
            <p class="fact"><b>調性</b>${info.tone.num}・${info.tone.zh}（${info.tone.keywordsZh}）<br>今天可以問自己：${info.tone.question}</p>
            <p class="fact"><b>波符</b>第 ${reading.wavespell.number} 波符・${reading.wavespell.seal.zh}波符<br>${reading.wavespell.seal.descZh}</p>
          </div>
        </div>
      </details>
      <section class="offers" aria-labelledby="offers-title">
        <h2 id="offers-title">延伸你的旅程</h2>
        <p>如果這張卡觸動了你</p>
        ${OFFERS.map(
          (o) => `<button class="offer" id="offer-${o.id}" type="button">
            <span class="offer__icon">${o.id === 'journey' ? ICONS.board : ICONS.plush}</span>
            <span><strong>${o.title}</strong><span>${o.subtitle}</span></span>
            ${ICONS.arrow}
          </button>`,
        ).join('')}
      </section>
      <div class="result__more">
        ${
          mode === 'kin'
            ? '<button id="more-a" class="text-link" type="button">查另一個生日</button><button id="more-b" class="text-link" type="button">抽今日指引卡</button>'
            : '<button id="more-a" class="text-link" type="button">查我的本命圖騰</button><button id="more-b" class="text-link" type="button">回首頁</button>'
        }
      </div>
      ${footer()}
    </section>`;

  el.querySelector('#kin-glyph')!.replaceWith(glyphElement(info.seal.num));

  const cross = el.querySelector('#oracle-cross')!;
  const roles = el.querySelector('#oracle-roles')!;
  (['guide', 'antipode', 'destiny', 'analog', 'occult'] as const).forEach((r) => cross.append(oracleCell(r, reading[r])));
  (['destiny', 'guide', 'analog', 'antipode', 'occult'] as const).forEach((r) => {
    const k = reading[r];
    const li = document.createElement('li');
    li.append(glyphElement(k.seal.num));
    li.insertAdjacentHTML(
      'beforeend',
      `<div><h3><em>${ORACLE_ROLES[r].zh}</em>${k.nameZh}<span class="nowrap">・Kin ${k.kin}</span></h3><p class="hint">${ORACLE_ROLES[r].hint}</p><p>${k.seal.descZh}</p></div>`,
    );
    roles.append(li);
  });

  el.querySelector('#nav-back')!.addEventListener('click', () => go('#/'));
  el.querySelector('#open-share')!.addEventListener('click', () =>
    openShare({ info, quoteZh: quote.zh, quoteEn: quote.en, label: shareLabel }),
  );
  el.querySelector('#redraw-btn')?.addEventListener('click', () => go('#/draw?redo=1'));
  OFFERS.forEach((o) => el.querySelector(`#offer-${o.id}`)!.addEventListener('click', () => openOfferSheet(o.id, info)));
  el.querySelector('#more-a')!.addEventListener('click', () => go(mode === 'kin' ? '#/birthday' : '#/birthday'));
  el.querySelector('#more-b')!.addEventListener('click', () => go(mode === 'kin' ? '#/draw' : '#/'));
}
