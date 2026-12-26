/** Bottom sheets, the share preview overlay and toasts. */
import type { KinInfo } from '../calendar/kin';
import { OFFERS, whatsappUrl, type Offer } from '../config';
import { canvasToBlob, renderShareImage, type ShareInput } from '../share/render';
import { ICONS } from './icons';

const root = () => document.getElementById('overlay-root')!;

export const isInAppBrowser = () => /Instagram|FBAN|FBAV|FB_IAB|Line\/|Threads/i.test(navigator.userAgent);

export function toast(text: string) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 2700);
}

let lastFocus: HTMLElement | null = null;

function openLayer(build: (close: () => void) => HTMLElement[], labelledBy?: string) {
  lastFocus = document.activeElement as HTMLElement | null;
  const backdrop = document.createElement('div');
  backdrop.className = 'backdrop';
  const nodes = build(close);
  const panel = nodes[0];
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  if (labelledBy) panel.setAttribute('aria-labelledby', labelledBy);
  root().append(backdrop, ...nodes);
  document.body.classList.add('is-locked');
  backdrop.addEventListener('click', close);
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
  document.addEventListener('keydown', onKey);
  requestAnimationFrame(() => panel.querySelector<HTMLElement>('a,button')?.focus());

  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    document.removeEventListener('keydown', onKey);
    backdrop.classList.add('is-leaving');
    nodes.forEach((n) => n.classList.add('is-leaving'));
    setTimeout(() => {
      backdrop.remove();
      nodes.forEach((n) => n.remove());
      document.body.classList.remove('is-locked');
      lastFocus?.focus?.();
    }, 240);
  }
  return close;
}

export function openOfferSheet(offerId: Offer['id'], info: KinInfo) {
  const offer = OFFERS.find((o) => o.id === offerId)!;
  const msg = offer.whatsappMessage.replace('{kin}', String(info.kin)).replace('{name}', info.nameZh);
  openLayer((close) => {
    const sheet = document.createElement('section');
    sheet.className = 'sheet';
    sheet.innerHTML = `
      <div class="sheet__grab"></div>
      <h2 id="sheet-title">${offer.title}</h2>
      <p>${offer.sheetText}</p>
      <div class="sheet__actions">
        <a id="sheet-whatsapp" class="btn btn--primary" href="${whatsappUrl(msg)}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp 查詢</a>
        <a id="sheet-instagram" class="btn btn--ghost" href="${offer.igUrl}" target="_blank" rel="noopener">${ICONS.instagram} ${offer.igLabel}</a>
      </div>
      <button id="sheet-close" class="text-link sheet__close" type="button">稍後再說</button>`;
    sheet.querySelector('#sheet-close')!.addEventListener('click', close);
    return [sheet];
  }, 'sheet-title');
}

export function openInfoSheet() {
  openLayer((close) => {
    const sheet = document.createElement('section');
    sheet.className = 'sheet';
    sheet.innerHTML = `
      <div class="sheet__grab"></div>
      <h2 id="info-title">甚麼是13月亮曆？</h2>
      <p style="text-align:left">13月亮曆源自古馬雅的卓爾金曆（Tzolkin），由 20 個太陽圖騰與 13 個銀河調性交織成 260 個「Kin」。每一天、每一個生日，都對應一個獨特的能量印記。</p>
      <p style="text-align:left">這裡的卡片不是預言，而是一面溫柔的鏡子——邀請你停下來，聆聽自己。</p>
      <button id="info-close" class="btn btn--ghost" type="button">明白了</button>`;
    sheet.querySelector('#info-close')!.addEventListener('click', close);
    return [sheet];
  }, 'info-title');
}

export function openShare(input: ShareInput) {
  const inApp = isInAppBrowser();
  const fileName = `SAH-Kin${input.info.kin}.png`;
  openLayer((close) => {
    const panel = document.createElement('section');
    panel.className = 'share';
    panel.innerHTML = `
      <div class="share__top">
        <span style="width:44px"></span>
        <h2 id="share-title">你的共時卡</h2>
        <button id="share-close" class="icon-btn" type="button" aria-label="關閉">${ICONS.close}</button>
      </div>
      <div class="share__loading" id="share-slot">正在製作你的卡片…</div>
      <p class="share__hint" id="share-hint"></p>
      <div class="share__actions" id="share-actions"></div>`;
    panel.querySelector('#share-close')!.addEventListener('click', close);
    build(panel).catch(() => {
      panel.querySelector('#share-slot')!.textContent = '製作失敗，請稍後再試';
    });
    return [panel];
  }, 'share-title');

  async function build(panel: HTMLElement) {
    const canvas = await renderShareImage(input);
    const dataUrl = canvas.toDataURL('image/png');
    const blob = await canvasToBlob(canvas);
    const file = new File([blob], fileName, { type: 'image/png' });

    const img = new Image();
    img.className = 'share__img';
    img.alt = `${input.info.nameZh}：${input.quoteZh}`;
    img.src = dataUrl; // data URL so long-press "save image" works in in-app browsers
    panel.querySelector('#share-slot')!.replaceWith(img);

    const hint = panel.querySelector<HTMLElement>('#share-hint')!;
    const actions = panel.querySelector<HTMLElement>('#share-actions')!;
    const canShareFiles = !inApp && !!navigator.canShare?.({ files: [file] });

    if (inApp) {
      hint.innerHTML = '<strong>長按上面的圖片</strong>，選擇「儲存圖片／加入相片」<br>再到 IG 限時動態使用 🌿';
      actions.innerHTML = `<p class="fine" style="text-align:center">小提示：按右上角「⋯」用 Safari / Chrome 開啟，可以一鍵分享</p>`;
      return;
    }

    hint.innerHTML = canShareFiles
      ? '按「分享」後選擇 Instagram，即可發佈到限時動態'
      : '下載後到 IG 限時動態使用<br>手機亦可長按圖片儲存';

    if (canShareFiles) {
      const btn = document.createElement('button');
      btn.id = 'share-native';
      btn.type = 'button';
      btn.className = 'btn btn--clay';
      btn.innerHTML = `${ICONS.share} 分享到 IG 限時動態`;
      btn.addEventListener('click', async () => {
        try {
          await navigator.share({ files: [file], title: input.info.nameZh });
        } catch (e) {
          if ((e as DOMException)?.name !== 'AbortError') toast('分享未能完成，可改用下載');
        }
      });
      actions.append(btn);
    }
    const dl = document.createElement('a');
    dl.id = 'share-download';
    dl.className = canShareFiles ? 'btn btn--ghost' : 'btn btn--clay';
    dl.href = URL.createObjectURL(blob);
    dl.download = fileName;
    dl.innerHTML = `${ICONS.download} 下載圖片`;
    dl.addEventListener('click', () => toast('已儲存，去 IG 分享你的能量吧'));
    actions.append(dl);
  }
}
