import { darkenHex, lightenHex, renderMascotSVG } from './mascot.js';

/**
 * Renders Don Trazo or Plumi freely (no card box) doing a specific activity along the learning path.
 * @param {'male'|'female'} gender
 * @param {string} accentHex
 * @param {'writing'|'balancing'|'calculating'|'celebrating'} activity
 * @param {number} size
 */
export function renderMascotActivitySVG(gender = 'male', accentHex = '#0f766e', activity = 'writing', size = 104) {
  const mood = activity === 'celebrating' ? 'celebrate' : activity === 'writing' ? 'happy' : 'idle';
  const rawMascot = renderMascotSVG(gender, accentHex, mood, 108)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');

  const primary = /^#[0-9a-fA-F]{6}$/.test(accentHex || '') ? accentHex : '#0f766e';
  const dark = darkenHex(primary, 0.22);
  const light = lightenHex(primary, 0.26);

  if (activity === 'writing') {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 144 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mascota escribiendo apuntes contables">
        <!-- Floating mini ledger note pad -->
        <g transform="translate(86, 56) rotate(8)">
          <rect x="0" y="0" width="44" height="52" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <rect x="0" y="0" width="44" height="11" rx="5" fill="${primary}"/>
          <line x1="8" y1="21" x2="36" y2="21" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="8" y1="30" x2="30" y2="30" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M9 40 L14 44 L23 35" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="33" cy="40" r="4" fill="#f59e0b"/>
        </g>
        <!-- Mascot slightly tilted writing -->
        <g transform="translate(4, 12) rotate(-7 54 56)">
          ${rawMascot}
        </g>
        <!-- Ink trail swirl at bottom -->
        <path d="M56 114 Q74 122 92 112" fill="none" stroke="${primary}" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round" opacity="0.75"/>
      </svg>
    `;
  }

  if (activity === 'balancing') {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 144 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mascota equilibrando partida doble">
        <!-- Floating mini balance pills -->
        <g transform="translate(88, 18)">
          <rect x="0" y="0" width="46" height="24" rx="12" fill="${light}" stroke="${primary}" stroke-width="1.6"/>
          <text x="23" y="15.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="${dark}">D = H ✓</text>
        </g>
        <!-- Floating golden coins -->
        <circle cx="114" cy="64" r="11" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <text x="114" y="68" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">$</text>
        <circle cx="100" cy="86" r="8.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
        <text x="100" y="89.5" text-anchor="middle" font-size="9" font-weight="900" fill="#78350f">+</text>
        <!-- Mascot -->
        <g transform="translate(2, 10) rotate(4 54 56)">
          ${rawMascot}
        </g>
      </svg>
    `;
  }

  if (activity === 'calculating') {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 144 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mascota calculando impuestos y Cuentas T">
        <!-- Floating % and T-account badge -->
        <g transform="translate(90, 14)">
          <circle cx="22" cy="22" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="22" y="27" text-anchor="middle" font-size="16" font-weight="900" fill="#b45309">%</text>
        </g>
        <g transform="translate(92, 68)">
          <rect x="0" y="0" width="42" height="36" rx="8" fill="#ffffff" stroke="${primary}" stroke-width="1.8"/>
          <line x1="6" y1="11" x2="36" y2="11" stroke="#1e293b" stroke-width="2.2"/>
          <line x1="21" y1="11" x2="21" y2="30" stroke="#1e293b" stroke-width="2"/>
          <text x="13" y="25" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f766e">D</text>
          <text x="29" y="25" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2563eb">H</text>
        </g>
        <!-- Mascot with tiny scholarly glasses -->
        <g transform="translate(4, 10)">
          ${rawMascot}
          <circle cx="44" cy="52" r="6.8" fill="none" stroke="#1e293b" stroke-width="1.9"/>
          <circle cx="60" cy="52" r="6.8" fill="none" stroke="#1e293b" stroke-width="1.9"/>
          <line x1="50.8" y1="52" x2="53.2" y2="52" stroke="#1e293b" stroke-width="1.9"/>
        </g>
      </svg>
    `;
  }

  // 'celebrating'
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 144 134" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mascota celebrando con trofeo">
      <!-- Floating mini trophy -->
      <g transform="translate(94, 44) rotate(8)">
        <path d="M8 8 H32 V20 C32 28 26 33 20 33 C14 33 8 28 8 20 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <path d="M8 12 C2 12 2 22 8 22" fill="none" stroke="#b45309" stroke-width="2"/>
        <path d="M32 12 C38 12 38 22 32 22" fill="none" stroke="#b45309" stroke-width="2"/>
        <rect x="17" y="33" width="6" height="8" fill="#d97706"/>
        <rect x="11" y="40" width="18" height="6" rx="2" fill="#92400e"/>
        <polygon points="20,13 21.8,17.2 26.2,17.5 22.8,20.4 23.8,24.8 20,22.4 16.2,24.8 17.2,20.4 13.8,17.5 18.2,17.2" fill="#fef08a"/>
      </g>
      <!-- Mascot + graduation cap -->
      <g transform="translate(6, 16)">
        ${rawMascot}
        <polygon points="52,2 76,12 52,21 28,12" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="42" y="15" width="20" height="7" rx="2" fill="#334155"/>
        <path d="M74 12 L78 24" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="78" cy="25" r="2.8" fill="#f59e0b"/>
      </g>
    </svg>
  `;
}

/**
 * Secondary Character #1: "Calcu" — friendly smiling calculator buddy
 */
export function renderCalcBuddySVG(size = 86, mood = 'happy') {
  const screenText = mood === 'celebrate' ? '100%!' : 'D = H';
  const eyes =
    mood === 'celebrate'
      ? `<path d="M36 53 Q40 48 44 53" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M56 53 Q60 48 64 53" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="40" cy="52" r="3.4" fill="#0f172a"/><circle cx="41.2" cy="50.8" r="1.1" fill="#fff"/>
         <circle cx="60" cy="52" r="3.4" fill="#0f172a"/><circle cx="61.2" cy="50.8" r="1.1" fill="#fff"/>`;

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 104 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Calcu la calculadora amigable">
      <ellipse cx="52" cy="103" rx="24" ry="4.5" fill="rgba(15,23,42,0.12)"/>
      <!-- Cute waving little arms -->
      <path d="M22 60 Q10 52 13 40" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="13" cy="39" r="3.8" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
      <path d="M82 60 Q94 52 91 40" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="91" cy="39" r="3.8" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>

      <!-- Calculator body -->
      <rect x="22" y="12" width="60" height="84" rx="14" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
      <rect x="26" y="16" width="8" height="74" rx="4" fill="#7dd3fc" opacity="0.45"/>

      <!-- LCD Screen -->
      <rect x="30" y="21" width="44" height="20" rx="5" fill="#d9f99d" stroke="#4d7c0f" stroke-width="1.8"/>
      <text x="52" y="34.5" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="900" fill="#1a2e05">${screenText}</text>

      <!-- Cute face area -->
      <rect x="30" y="45" width="44" height="20" rx="8" fill="#ffffff" fill-opacity="0.92"/>
      <ellipse cx="35" cy="57" rx="3" ry="1.8" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="69" cy="57" rx="3" ry="1.8" fill="#fb7185" opacity="0.55"/>
      ${eyes}
      <path d="M46 58.5 Q52 64 58 58.5" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Colorful keypad buttons -->
      <rect x="30" y="70" width="12" height="9" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="46" y="70" width="12" height="9" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="62" y="70" width="12" height="9" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>
      <rect x="30" y="82" width="12" height="9" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="46" y="82" width="12" height="9" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="62" y="82" width="12" height="9" rx="3" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>
    </svg>
  `;
}

/**
 * Secondary Character #2: "Balancín" — cheerful double-entry balance scale buddy
 */
export function renderScaleBuddySVG(size = 86) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 112 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balancín la balanza contable">
      <ellipse cx="56" cy="99" rx="28" ry="4.5" fill="rgba(15,23,42,0.12)"/>
      <!-- Base -->
      <rect x="32" y="85" width="48" height="10" rx="5" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <!-- Center pillar -->
      <rect x="48" y="28" width="16" height="58" rx="7" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <!-- Top crossbeam -->
      <rect x="16" y="24" width="80" height="8" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <circle cx="56" cy="24" r="7" fill="#fde047" stroke="#b45309" stroke-width="2"/>

      <!-- Left Pan (Debe) -->
      <line x1="24" y1="32" x2="14" y2="58" stroke="#92400e" stroke-width="1.8"/>
      <line x1="24" y1="32" x2="34" y2="58" stroke="#92400e" stroke-width="1.8"/>
      <path d="M10 58 Q24 72 38 58 Z" fill="#0f766e" stroke="#115e59" stroke-width="1.8"/>
      <text x="24" y="54" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f766e">DEBE</text>

      <!-- Right Pan (Haber) -->
      <line x1="88" y1="32" x2="78" y2="58" stroke="#92400e" stroke-width="1.8"/>
      <line x1="88" y1="32" x2="98" y2="58" stroke="#92400e" stroke-width="1.8"/>
      <path d="M74 58 Q88 72 102 58 Z" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="88" y="54" text-anchor="middle" font-size="9.5" font-weight="900" fill="#2563eb">HABER</text>

      <!-- Cute face on pillar -->
      <circle cx="56" cy="56" r="13" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
      <circle cx="51.5" cy="54" r="2.2" fill="#0f172a"/>
      <circle cx="60.5" cy="54" r="2.2" fill="#0f172a"/>
      <path d="M51.5 60 Q56 64 60.5 60" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}

/**
 * Secondary Character #3: "Librito" — smiling accounting ledger book buddy
 */
export function renderLedgerBuddySVG(size = 84) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 108 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Librito el libro contable">
      <ellipse cx="54" cy="99" rx="26" ry="4.5" fill="rgba(15,23,42,0.12)"/>
      <!-- Bookmark ribbon -->
      <path d="M68 14 L68 32 L73 27 L78 32 L78 14 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.4"/>
      <!-- Book cover -->
      <rect x="20" y="18" width="68" height="76" rx="12" fill="#10b981" stroke="#047857" stroke-width="2.4"/>
      <!-- Spine -->
      <rect x="20" y="18" width="14" height="76" rx="8" fill="#059669" stroke="#047857" stroke-width="2"/>
      <!-- White label/face -->
      <rect x="40" y="34" width="40" height="32" rx="9" fill="#ffffff" stroke="#047857" stroke-width="1.6"/>
      <circle cx="52" cy="47" r="3" fill="#0f172a"/><circle cx="53" cy="46" r="1" fill="#fff"/>
      <circle cx="68" cy="47" r="3" fill="#0f172a"/><circle cx="69" cy="46" r="1" fill="#fff"/>
      <ellipse cx="47" cy="53" rx="2.8" ry="1.6" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="73" cy="53" rx="2.8" ry="1.6" fill="#fb7185" opacity="0.55"/>
      <path d="M55 55 Q60 60 65 55" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      <!-- NIIF badge -->
      <rect x="42" y="73" width="36" height="13" rx="6" fill="#d1fae5"/>
      <text x="60" y="82.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065f46">NIIF ✓</text>
    </svg>
  `;
}

/**
 * Secondary Character #4: "Monedita" — cheerful golden coin character for celebrations
 */
export function renderCoinBuddySVG(size = 76) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monedita celebrando">
      <ellipse cx="48" cy="89" rx="20" ry="4" fill="rgba(15,23,42,0.12)"/>
      <circle cx="48" cy="46" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
      <circle cx="48" cy="46" r="26" fill="#fde047" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M36 42 Q40 36 44 42" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M52 42 Q56 36 60 42" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="33" cy="49" rx="3.2" ry="1.8" fill="#f97316" opacity="0.5"/>
      <ellipse cx="63" cy="49" rx="3.2" ry="1.8" fill="#f97316" opacity="0.5"/>
      <path d="M40 52 Q48 61 56 52" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M16 20 L18 15 L20 20 L25 22 L20 24 L18 29 L16 24 L11 22 Z" fill="#f59e0b"/>
      <path d="M78 16 L80 12 L82 16 L86 18 L82 20 L80 24 L78 20 L74 18 Z" fill="#22c55e"/>
    </svg>
  `;
}

/**
 * Crisp level icons rendered inside each big round path node
 */
export function renderUnitNodeIconSVG(unitNumber, locked = false) {
  if (locked) {
    return `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  }
  if (unitNumber === 1) {
    // Pillars / Foundation icon
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10L12 4l9 6"/><path d="M5 10v8"/><path d="M10 10v8"/><path d="M14 10v8"/><path d="M19 10v8"/><path d="M3 18h18"/></svg>`;
  }
  if (unitNumber === 2) {
    // Double-entry scale / journal icon
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-2.5 6h5L5 7z"/><path d="M19 7l-2.5 6h5L19 7z"/><path d="M8 21h8"/></svg>`;
  }
  if (unitNumber === 3) {
    // Tax % & ledger icon
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="9" y1="16" x2="15" y2="11"/><circle cx="9.5" cy="11.5" r="1"/><circle cx="14.5" cy="15.5" r="1"/></svg>`;
  }
  if (unitNumber === 4) {
    // Financial Statements / Chart
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/></svg>`;
  }
  if (unitNumber === 5) {
    // Closing adjustments, Inventory & Depreciation (Layers/Package)
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12 20 7.5"/><path d="M12 12v9"/><path d="M12 12 4 7.5"/></svg>`;
  }
  if (unitNumber === 6) {
    // Receivables Impairment & Payroll (Users/Shield)
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
  }
  if (unitNumber === 7) {
    // Cash Flows & Equity (Flow Arrows)
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`;
  }
  // Unit 8: Master Trophy
  return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
}
