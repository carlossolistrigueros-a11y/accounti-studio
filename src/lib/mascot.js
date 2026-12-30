export const COLOR_THEMES = [
  { id: 'teal', name: 'Esmeralda', hex: '#0f766e' },
  { id: 'blue', name: 'Azul Real', hex: '#2563eb' },
  { id: 'pink', name: 'Rosa', hex: '#db2777' },
  { id: 'orange', name: 'Coral', hex: '#ea580c' },
  { id: 'green', name: 'Bosque', hex: '#15803d' },
  { id: 'cyan', name: 'Turquesa', hex: '#0891b2' },
  { id: 'amber', name: 'Ámbar', hex: '#b45309' },
  { id: 'red', name: 'Rubí', hex: '#dc2626' }
];

function hexToRgb(hex) {
  const clean = String(hex || '#0f766e').replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 15, g: 118, b: 110 };
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function darkenHex(hex, factor = 0.24) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r * (1 - factor), g * (1 - factor), b * (1 - factor));
}

export function lightenHex(hex, factor = 0.22) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
}

export function getContrastForeground(hex) {
  const { r, g, b } = hexToRgb(hex);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 165 ? '#111c1a' : '#ffffff';
}

export function applyAccentColor(hex) {
  const validHex = /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex : '#0f766e';
  const { r, g, b } = hexToRgb(validHex);
  const darkHex = darkenHex(validHex, 0.24);
  const fg = getContrastForeground(validHex);

  const root = document.documentElement;
  root.style.setProperty('--primary', validHex);
  root.style.setProperty('--primary-dark', darkHex);
  root.style.setProperty('--primary-soft', `rgba(${r}, ${g}, ${b}, 0.14)`);
  root.style.setProperty('--primary-fg', fg);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', validHex);

  return validHex;
}

export function getMascotInfo(gender) {
  if (gender === 'female') {
    return {
      name: 'Plumi',
      title: 'Lapicero con cola de Barbie',
      greeting: '¡Hola! Soy Plumi, tu compañera de Contaduría Privada.'
    };
  }
  return {
    name: 'Don Trazo',
    title: 'Bolígrafo con bigote',
    greeting: '¡Hola! Soy Don Trazo, tu compañero de Contaduría Privada.'
  };
}

/**
 * Renders the ACCOUNTI Studio mascot SVG:
 * - gender === 'male': Bolígrafo con bigote
 * - gender === 'female': Lapicero con cola de Barbie
 * @param {'male'|'female'} gender
 * @param {string} accentHex
 * @param {'idle'|'happy'|'encourage'|'celebrate'} mood
 * @param {number} size
 */
export function renderMascotSVG(gender = 'male', accentHex = '#0f766e', mood = 'idle', size = 84) {
  const bodyColor = /^#[0-9a-fA-F]{6}$/.test(accentHex || '') ? accentHex : '#0f766e';
  const bodyDark = darkenHex(bodyColor, 0.22);
  const bodyLight = lightenHex(bodyColor, 0.28);
  const isFemale = gender === 'female';

  // Facial expressions by mood
  const eyesMarkup =
    mood === 'happy' || mood === 'celebrate'
      ? `
        <path d="M40 53 Q44 47 48 53" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M56 53 Q60 47 64 53" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      `
      : `
        <circle cx="44" cy="52" r="3.4" fill="#1e293b"/>
        <circle cx="45.2" cy="50.8" r="1.1" fill="#ffffff"/>
        <circle cx="60" cy="52" r="3.4" fill="#1e293b"/>
        <circle cx="61.2" cy="50.8" r="1.1" fill="#ffffff"/>
      `;

  const lashesMarkup = isFemale
    ? `
      <path d="M39 49 L36 46.5 M41.5 47.5 L40 45" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M65 49 L68 46.5 M62.5 47.5 L64 45" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
    `
    : `
      <path d="M39 45.5 Q44 43 48.5 45.5" fill="none" stroke="#3b271c" stroke-width="2" stroke-linecap="round"/>
      <path d="M55.5 45.5 Q60 43 65 45.5" fill="none" stroke="#3b271c" stroke-width="2" stroke-linecap="round"/>
    `;

  const mouthMarkup =
    mood === 'encourage'
      ? `<path d="M47 66 Q52 63 57 66" fill="none" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round"/>`
      : mood === 'celebrate'
        ? `<path d="M45 62 Q52 71 59 62 Z" fill="#1e293b"/><path d="M48 66 Q52 69 56 66" fill="none" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/>`
        : `<path d="M46 62.5 Q52 68 58 62.5" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;

  const mustacheMarkup = !isFemale
    ? `
      <!-- Classic gentleman handlebar mustache -->
      <path d="M52 59.5 C48 56 41 56.5 36.5 60.5 C34.5 62.2 35.5 64.5 38 63.5 C41.5 62 47.5 64 52 61.5 C56.5 64 62.5 62 66 63.5 C68.5 64.5 69.5 62.2 67.5 60.5 C63 56.5 56 56 52 59.5 Z" fill="#3b271c"/>
      <path d="M52 60 C48.5 57.5 43 58 39 60.5" fill="none" stroke="#5c3d2e" stroke-width="1" stroke-linecap="round"/>
    `
    : '';

  const barbiePonytailMarkup = isFemale
    ? `
      <!-- High Barbie-style flowing blonde ponytail -->
      <path d="M62 21 C76 11 94 17 95 36 C96 51 87 64 89 74 C82 70 76 62 77 50 C78 39 74 31 64 29 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M72 22 C83 22 88 32 86 46 C84 55 82 61 84 67" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Swept blonde bangs across top of pen -->
      <path d="M35 32 C37 20 65 18 69 32 C61 27 45 27 35 32 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Pink Barbie scrunchie / bow -->
      <ellipse cx="64" cy="24" rx="7.5" ry="5" transform="rotate(-22 64 24)" fill="#ec4899" stroke="#be185d" stroke-width="1.4"/>
      <circle cx="64" cy="24" r="3.2" fill="#f472b6"/>
      <path d="M68 27 L76 32 L71 36 Z" fill="#ec4899"/>
    `
    : '';

  const sparklesMarkup =
    mood === 'celebrate' || mood === 'happy'
      ? `
        <path d="M18 30 L20 25 L22 30 L27 32 L22 34 L20 39 L18 34 L13 32 Z" fill="#f59e0b"/>
        <circle cx="88" cy="24" r="2.8" fill="#22c55e"/>
        <circle cx="22" cy="76" r="2.4" fill="${bodyColor}"/>
      `
      : '';

  const maleMouthOffset = !isFemale ? `<g transform="translate(0, 3.5)">${mouthMarkup}</g>` : mouthMarkup;

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 108 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isFemale ? 'Lapicero con cola de Barbie' : 'Bolígrafo con bigote'}">
      ${sparklesMarkup}
      ${barbiePonytailMarkup}

      <!-- Soft shadow underneath -->
      <ellipse cx="52" cy="105" rx="18" ry="4" fill="rgba(0,0,0,0.12)"/>

      <!-- Top clicker button -->
      <rect x="44" y="10" width="16" height="10" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
      <rect x="47" y="12" width="4" height="6" rx="1.5" fill="#ffffff" opacity="0.7"/>

      <!-- Metallic side clip -->
      <path d="M35 28 L28 28 Q24 28 24 33 L24 58 Q24 62 28 62 L30 62 L30 35 L35 35 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" stroke-linejoin="round"/>

      <!-- Main pen barrel -->
      <rect x="34" y="21" width="36" height="58" rx="12" fill="${bodyColor}" stroke="${bodyDark}" stroke-width="2"/>
      <!-- Glossy highlight on pen barrel -->
      <rect x="39" y="26" width="5.5" height="46" rx="3" fill="${bodyLight}" opacity="0.55"/>

      <!-- Cute face window -->
      <rect x="37" y="40" width="30" height="31" rx="10" fill="#ffffff" fill-opacity="0.92"/>

      <!-- Rosy cheeks -->
      <ellipse cx="40.5" cy="58" rx="3" ry="1.8" fill="#fb7185" opacity="${isFemale ? '0.65' : '0.35'}"/>
      <ellipse cx="63.5" cy="58" rx="3" ry="1.8" fill="#fb7185" opacity="${isFemale ? '0.65' : '0.35'}"/>

      ${lashesMarkup}
      ${eyesMarkup}
      ${maleMouthOffset}
      ${mustacheMarkup}

      <!-- Golden collar ring -->
      <rect x="34" y="75" width="36" height="6" rx="2.5" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>

      <!-- Tapered pen tip cone -->
      <path d="M36 81 L68 81 L56 99 Q52 103 48 99 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Ink ball tip -->
      <circle cx="52" cy="100" r="3.4" fill="${bodyDark}"/>
    </svg>
  `;
}
