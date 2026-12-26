/** Inline line icons (stroke = currentColor). */
const svg = (inner: string, vb = '0 0 24 24') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const ICONS = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  calendar: svg('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  cards: svg('<rect x="7" y="4" width="11" height="15" rx="2.5" transform="rotate(8 12 12)"/><rect x="5" y="5" width="11" height="15" rx="2.5"/><circle cx="10.5" cy="12.5" r="2"/>'),
  info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>'),
  download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 19h14"/>'),
  share: svg('<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12v6a2 2 0 002 2h8a2 2 0 002-2v-6"/>'),
  chev: svg('<path d="M6 9l6 6 6-6"/>'),
  arrow: svg('<path d="M9 6l6 6-6 6"/>'),
  whatsapp: svg('<path d="M4 20l1.2-3.6A8 8 0 1112 20a8 8 0 01-4.1-1.1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.2-1.8-1-.8.7a4 4 0 01-2-2l.7-.8-1-1.8z"/>'),
  instagram: svg('<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/>'),
  board: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 3.5v4.5M12 16v4.5M3.5 12H8M16 12h4.5"/>'),
  plush: svg('<path d="M12 20c-4.4 0-7-2.6-7-6.2C5 10.4 8 8 12 8s7 2.4 7 5.8C19 17.4 16.4 20 12 20z"/><circle cx="7.5" cy="7" r="2.2"/><circle cx="16.5" cy="7" r="2.2"/><circle cx="10" cy="13" r=".5" fill="currentColor"/><circle cx="14" cy="13" r=".5" fill="currentColor"/><path d="M10.8 15.5c.7.6 1.7.6 2.4 0"/>'),
  leaf: svg('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>'),
};

/** Thin-line sun & moon emblem for the home screen. */
export const EMBLEM = `<svg class="emblem" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" aria-hidden="true">
  <g class="spin">
    ${Array.from({ length: 24 }, (_, i) => {
      const a = (i * Math.PI * 2) / 24;
      const r1 = i % 2 ? 40 : 38;
      const r2 = 45;
      return `<line x1="${(50 + r1 * Math.cos(a)).toFixed(2)}" y1="${(50 + r1 * Math.sin(a)).toFixed(2)}" x2="${(50 + r2 * Math.cos(a)).toFixed(2)}" y2="${(50 + r2 * Math.sin(a)).toFixed(2)}"/>`;
    }).join('')}
  </g>
  <circle cx="50" cy="50" r="33" stroke-dasharray="1 3"/>
  <circle cx="50" cy="50" r="24"/>
  <path d="M56 32a18 18 0 100 36a22 22 0 010-36z" stroke="#6E8468"/>
  <circle cx="17" cy="50" r="2"/><circle cx="83" cy="50" r="2"/><circle cx="50" cy="17" r="2"/>
</svg>`;

/** Concentric motif for the card back. */
export const CARD_BACK = `<svg viewBox="0 0 100 150" fill="none" stroke="currentColor" stroke-width="0.7" stroke-linecap="round" aria-hidden="true">
  <circle cx="50" cy="75" r="30"/><circle cx="50" cy="75" r="22"/><circle cx="50" cy="75" r="14"/><circle cx="50" cy="75" r="6"/>
  <circle cx="50" cy="75" r="38" stroke-dasharray="0.8 3"/>
  <path d="M50 20v12M50 118v12"/>
  ${[24, 28, 32].map((y) => `<circle cx="50" cy="${y - 10}" r="1.6"/>`).join('')}
  ${[128, 132, 136].map((y) => `<circle cx="50" cy="${y}" r="1.6"/>`).join('')}
  ${Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return `<circle cx="${(50 + 30 * Math.cos(a)).toFixed(2)}" cy="${(75 + 30 * Math.sin(a)).toFixed(2)}" r="2.2" fill="#F4EDE2"/>`;
  }).join('')}
</svg>`;
