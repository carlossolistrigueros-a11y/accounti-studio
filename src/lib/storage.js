export const STORAGE_KEY = 'accounti_studio_state_v1';

export const r2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

export const fmtNum = (n) => {
  const val = r2(n);
  const abs = Math.abs(val);
  const [intPart, decPart] = abs.toFixed(2).split('.');
  const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${val < 0 ? '-' : ''}${groupedInt},${decPart}`;
};

export const fmtMoney = (n, currency = '$') => `${currency}${fmtNum(n)}`;

export function defaultState() {
  return {
    onboarded: false,
    placementDone: false,
    placementLevel: null,
    placementScore: null,
    profile: {
      name: '',
      gender: 'male', // 'male' (bolígrafo con bigote) | 'female' (lapicero con cola de Barbie)
      studyTrack: 'colegial', // 'colegial' (básico) | 'universitario' (intermedio) | 'profesional' (avanzado)
      accentColor: '#0f766e',
      birthDate: '',
      countryCode: 'CR',
      countryName: 'Costa Rica',
      currency: '$',
      vatName: 'IVA',
      vatRate: 13,
      incomeTaxName: 'Impuesto sobre la Renta',
      incomeTaxRate: 30
    },
    progress: {
      xp: 0,
      streak: 1,
      hearts: 5,
      maxHearts: 5,
      completedLessons: [],
      unlockedUnits: [],
      readComics: [],
      practiceSolved: 0
    },
    settings: {
      sound: true,
      haptics: true,
      theme: 'system' // 'system' | 'light' | 'dark'
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      progress: { ...base.progress, ...(parsed.progress || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function resetStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getRankInfo(xp) {
  if (xp >= 450) return { title: 'Contador NIIF PYMES', level: 4, nextXp: 600 };
  if (xp >= 250) return { title: 'Analista Contable', level: 3, nextXp: 450 };
  if (xp >= 100) return { title: 'Auxiliar Contable', level: 2, nextXp: 250 };
  return { title: 'Aprendiz Contable', level: 1, nextXp: 100 };
}

export function computeAge(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age >= 0 && age < 120 ? age : null;
}
