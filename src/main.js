import './styles/main.css';
import { COUNTRIES, CURRENCIES } from './data/countries.js';
import { GLOSSARY } from './data/glossary.js';
import {
  STUDY_TRACKS,
  buildCurriculum,
  buildPlacementQuestions,
  generatePracticeStep,
  getStudyTrackInfo,
  getTaxCtx
} from './data/curriculum.js';
import {
  computeAge,
  defaultState,
  esc,
  fmtMoney,
  getRankInfo,
  loadState,
  r2,
  resetStorage,
  saveState
} from './lib/storage.js';
import {
  COLOR_THEMES,
  applyAccentColor,
  getMascotInfo,
  renderMascotSVG
} from './lib/mascot.js';
import {
  renderCalcBuddySVG,
  renderCoinBuddySVG,
  renderLedgerBuddySVG,
  renderMascotActivitySVG,
  renderScaleBuddySVG,
  renderUnitNodeIconSVG
} from './lib/characters.js';
import { renderVisualGuide } from './lib/visuals.js';
import { buildComics, renderComicPanelSVG } from './data/comics.js';
import { renderUnitInfographic } from './lib/infographics.js';
import {
  initNativeShell,
  isNativeAndroid,
  triggerFeedback,
  updateNativeStatusBarColor
} from './lib/native.js';

let state = loadState();

let ui = {
  screen: state.onboarded ? (state.placementDone ? 'home' : 'placement-intro') : 'onboarding',
  tab: 'ruta', // 'ruta' | 'practica' | 'comics' | 'glosario' | 'perfil'
  activeUnitId: null,
  pathNotice: '',
  activeComicId: null,
  activeInfographicUnitId: null,
  glossaryFilter: 'Todos',
  glossarySearch: '',
  session: null,
  draft: { ...state.profile },
  profileSavedNotice: false
};

function getActiveAccentColor() {
  return ui.screen === 'onboarding'
    ? ui.draft.accentColor || '#0f766e'
    : state.profile.accentColor || '#0f766e';
}

function applyThemeAndColor() {
  const t = state.settings.theme || 'system';
  if (t === 'light' || t === 'dark') {
    document.documentElement.setAttribute('data-theme', t);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const color = applyAccentColor(getActiveAccentColor());
  updateNativeStatusBarColor(color);
}

const ICONS = {
  logo: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6"/><path d="M9 11h6"/><path d="M9 15h4"/></svg>`,
  flame: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.7 3.2-1.8 5.2-1.8 7.8 0 1.4 1 2.4 2.3 2.4 1.5 0 2.6-1.4 2.6-3.2 0-.6-.1-1.3-.4-1.9 2.7 1.7 4.3 4.4 4.3 7.4A7 7 0 0 1 5 14.5C5 10.2 8.2 6.8 12 2z"/></svg>`,
  heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  bolt: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  lock: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  ruta: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  practica: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/></svg>`,
  comics: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>`,
  infographic: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16v-6"/></svg>`,
  glosario: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  perfil: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
};

function getAllLessonsFlat() {
  const units = buildCurriculum(state.profile);
  const flat = [];
  units.forEach((u) => u.lessons.forEach((l) => flat.push({ ...l, unitId: u.id, unitNumber: u.number })));
  return flat;
}

const isLessonCompleted = (id) => state.progress.completedLessons.includes(id);

function isLessonUnlocked(id) {
  const all = getAllLessonsFlat();
  const idx = all.findIndex((l) => l.id === id);
  if (idx <= 0) return true;
  if (isLessonCompleted(id)) return true;
  return isLessonCompleted(all[idx - 1].id);
}

function getNextLessonId() {
  const all = getAllLessonsFlat();
  return (all.find((l) => !isLessonCompleted(l.id)) || all[all.length - 1]).id;
}

function isUnitAccessible(unit, units) {
  if (unit.number === 1) return true;
  if (unit.lessons.some((l) => isLessonCompleted(l.id) || isLessonUnlocked(l.id))) return true;
  const prev = units.find((u) => u.number === unit.number - 1);
  return Boolean(prev && prev.lessons.every((l) => isLessonCompleted(l.id)));
}

function isUnitEntered(unitId) {
  if (!Array.isArray(state.progress.unlockedUnits)) state.progress.unlockedUnits = [];
  return state.progress.unlockedUnits.includes(unitId) || state.progress.completedLessons.length > 0;
}

function ensureUnitUnlocked(unitId) {
  if (!Array.isArray(state.progress.unlockedUnits)) state.progress.unlockedUnits = [];
  if (!state.progress.unlockedUnits.includes(unitId)) {
    state.progress.unlockedUnits.push(unitId);
    saveState(state);
  }
}

// ==================== REUSABLE PICKER MARKUP ====================

function renderColorPickerHTML(currentHex, prefix) {
  return `
    <div class="color-grid">
      ${COLOR_THEMES.map((ct) => {
        const active = ct.hex.toLowerCase() === (currentHex || '').toLowerCase();
        return `
          <button
            type="button"
            data-color-prefix="${prefix}"
            data-color-hex="${ct.hex}"
            title="${esc(ct.name)}"
            aria-label="Color ${esc(ct.name)}"
            class="color-swatch ${active ? 'active' : ''}"
            style="background:${ct.hex}; color:#fff;"
          >
            ${active ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          </button>
        `;
      }).join('')}
      <label class="color-custom-wrap" title="Elegir color personalizado">
        <input id="${prefix}-custom-color" type="color" value="${esc(currentHex || '#0f766e')}" />
        <span>Otro</span>
      </label>
    </div>
  `;
}

function renderGenderPickerHTML(currentGender, accentColor, prefix) {
  return `
    <div class="gender-grid">
      <button type="button" data-gender-prefix="${prefix}" data-gender-val="male" class="gender-card ${currentGender === 'male' ? 'active' : ''}">
        ${renderMascotSVG('male', accentColor, 'idle', 64)}
        <strong class="text-sm">Hombre</strong>
        <span class="text-xs muted">Bolígrafo con bigote</span>
      </button>
      <button type="button" data-gender-prefix="${prefix}" data-gender-val="female" class="gender-card ${currentGender === 'female' ? 'active' : ''}">
        ${renderMascotSVG('female', accentColor, 'idle', 64)}
        <strong class="text-sm">Mujer</strong>
        <span class="text-xs muted">Lapicero cola de Barbie</span>
      </button>
    </div>
  `;
}

function renderStudyTrackPickerHTML(currentTrack, prefix) {
  const activeId = currentTrack || 'colegial';
  return `
    <div class="track-grid">
      ${STUDY_TRACKS.map((t) => {
        const isActive = t.id === activeId;
        return `
          <button
            type="button"
            data-track-prefix="${prefix}"
            data-track-val="${t.id}"
            class="track-card ${isActive ? 'active' : ''}"
          >
            <div class="track-card-icon" aria-hidden="true">${t.icon}</div>
            <div style="flex:1; min-width:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <strong class="text-sm">${esc(t.label)} (${esc(t.levelLabel)})</strong>
                <span class="tag-badge ${isActive ? '' : 'neutral'}" style="font-size:10.5px;">${t.levelsCount} niveles</span>
              </div>
              <div class="text-xs muted" style="margin-top:2px; line-height:1.35;">${esc(t.shortDesc)}</div>
            </div>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function buildJourneyTrailSVG(stopCount) {
  const count = Math.max(2, stopCount);
  const stepH = 164;
  const totalH = count * stepH;
  const pts = Array.from({ length: count }, (_, i) => ({
    x: i % 2 === 0 ? 92 : 268,
    y: Math.round(i * stepH + stepH / 2)
  }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const midY = Math.round((p0.y + p1.y) / 2);
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return `
    <svg class="journey-trail-svg" viewBox="0 0 360 ${totalH}" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="${d}"
        fill="none"
        stroke="var(--border-strong)"
        stroke-width="8"
        stroke-linecap="round"
        stroke-dasharray="14 14"
        opacity="0.72"
      />
    </svg>
  `;
}

// ==================== SESSION LOGIC ====================

function initStepInputState(step) {
  if (step.type === 'mcq' || step.type === 'statement') return { selectedIndex: null };
  if (step.type === 'equation' || step.type === 'taccount') return { selectedValue: null };
  if (step.type === 'classify') return { assignments: {} };
  if (step.type === 'journal') {
    const count = Math.max(2, step.expected.length);
    return {
      rows: Array.from({ length: count }, () => ({ account: '', side: 'debe', amount: '' })),
      activeRow: 0
    };
  }
  return {};
}

function startPlacementTest() {
  const steps = buildPlacementQuestions(state.profile);
  ui.session = {
    mode: 'placement',
    title: 'Test de Nivelación',
    steps,
    index: 0,
    correctCount: 0,
    topicResults: [],
    checked: false,
    isCorrect: false,
    input: initStepInputState(steps[0])
  };
  ui.screen = 'session';
  render();
}

function skipPlacementToBeginner() {
  state.placementDone = true;
  state.placementLevel = 'inicial';
  state.placementScore = 0;
  saveState(state);
  ui.screen = 'home';
  ui.tab = 'ruta';
  render();
}

function startLesson(lessonId) {
  const lesson = getAllLessonsFlat().find((l) => l.id === lessonId);
  if (!lesson) return;
  if (state.progress.hearts <= 0) {
    state.progress.hearts = state.progress.maxHearts;
    saveState(state);
  }
  ui.session = {
    mode: 'lesson',
    lessonId: lesson.id,
    title: lesson.title,
    xpReward: lesson.xp,
    steps: lesson.steps,
    index: 0,
    correctCount: 0,
    exerciseCount: lesson.steps.filter((s) => s.type !== 'concept').length,
    checked: false,
    isCorrect: false,
    input: initStepInputState(lesson.steps[0])
  };
  ui.screen = 'session';
  render();
}

function startPracticeSession() {
  const steps = [
    generatePracticeStep(state.profile),
    generatePracticeStep(state.profile),
    generatePracticeStep(state.profile)
  ];
  ui.session = {
    mode: 'practice',
    title: 'Práctica Libre',
    xpReward: 30,
    steps,
    index: 0,
    correctCount: 0,
    exerciseCount: steps.length,
    checked: false,
    isCorrect: false,
    input: initStepInputState(steps[0])
  };
  ui.screen = 'session';
  render();
}

function canCheckCurrentStep() {
  const s = ui.session;
  if (!s) return false;
  const step = s.steps[s.index];
  if (step.type === 'concept') return true;
  if (step.type === 'mcq' || step.type === 'statement') return s.input.selectedIndex !== null;
  if (step.type === 'equation' || step.type === 'taccount') return s.input.selectedValue !== null;
  if (step.type === 'classify') return Object.keys(s.input.assignments).length === step.items.length;
  if (step.type === 'journal') {
    return s.input.rows.filter((r) => r.account && Number(r.amount) > 0).length >= 2;
  }
  return false;
}

function evaluateCurrentStep() {
  const s = ui.session;
  const step = s.steps[s.index];
  if (step.type === 'concept') return true;
  if (step.type === 'mcq') return s.input.selectedIndex === step.correctIndex;
  if (step.type === 'statement') return Boolean(step.options[s.input.selectedIndex]?.correct);
  if (step.type === 'equation') return Number(s.input.selectedValue) === Number(step.answer);
  if (step.type === 'taccount') return s.input.selectedValue === `${step.expectedBalance}-${step.expectedSide}`;
  if (step.type === 'classify') {
    return step.items.every((item, idx) => s.input.assignments[idx] === item.answer);
  }
  if (step.type === 'journal') {
    const entered = s.input.rows
      .filter((r) => r.account && Number(r.amount) > 0)
      .map((r) => ({ account: r.account, side: r.side, amount: r2(r.amount) }));
    if (entered.length !== step.expected.length) return false;
    const used = new Array(entered.length).fill(false);
    for (const exp of step.expected) {
      const idx = entered.findIndex(
        (e, i) => !used[i] && e.account === exp.account && e.side === exp.side && Math.abs(e.amount - r2(exp.amount)) <= 0.02
      );
      if (idx === -1) return false;
      used[idx] = true;
    }
    return true;
  }
  return false;
}

function handleCheckStep() {
  const s = ui.session;
  if (!s || s.checked) return;
  const step = s.steps[s.index];
  if (step.type === 'concept') {
    advanceSessionStep();
    return;
  }
  const ok = evaluateCurrentStep();
  s.checked = true;
  s.isCorrect = ok;
  if (ok) {
    s.correctCount++;
    triggerFeedback('correct', state.settings);
  } else {
    triggerFeedback('wrong', state.settings);
    if (s.mode === 'lesson' && state.progress.hearts > 0) {
      state.progress.hearts = Math.max(0, state.progress.hearts - 1);
      saveState(state);
    }
  }
  if (s.mode === 'placement') s.topicResults.push({ topic: step.topic, ok });
  render();
}

function advanceSessionStep() {
  const s = ui.session;
  if (!s) return;
  if (s.index + 1 < s.steps.length) {
    s.index++;
    s.checked = false;
    s.isCorrect = false;
    s.input = initStepInputState(s.steps[s.index]);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    finishSession();
  }
}

function finishSession() {
  const s = ui.session;
  triggerFeedback('complete', state.settings);

  if (s.mode === 'placement') {
    const score = s.correctCount;
    const track = getStudyTrackInfo(state.profile.studyTrack);
    let level = 'inicial';
    let bonusXp = 25;
    let unlockedMsg = `Perfil ${track.label} (${track.levelsCount} niveles): comenzarás desde el Nivel 1 con guías paso a paso.`;
    const autoComplete = [];

    if (track.id === 'colegial') {
      if (score >= 4) {
        level = 'intermedio';
        bonusXp = 80;
        autoComplete.push('u1-l1', 'u1-l2', 'u1-l3', 'u1-l4');
        ensureUnitUnlocked('u1');
        ensureUnitUnlocked('u2');
        unlockedMsg = '¡Excelente base colegial! Completamos el Nivel 1 y desbloqueamos el Nivel 2: Partida Doble.';
      }
    } else if (track.id === 'profesional') {
      if (score >= 5) {
        level = 'avanzado';
        bonusXp = 200;
        autoComplete.push('u1-l1', 'u1-l2', 'u1-l3', 'u1-l4', 'u2-l1', 'u2-l2', 'u2-l3', 'u3-l1', 'u3-l2', 'u3-l3');
        ['u1', 'u2', 'u3', 'u4'].forEach(ensureUnitUnlocked);
        unlockedMsg = '¡Nivel Profesional destacado! Desbloqueamos hasta el Nivel 4 para avanzar por los niveles avanzados (4 al 8).';
      } else if (score >= 3) {
        level = 'intermedio';
        bonusXp = 110;
        autoComplete.push('u1-l1', 'u1-l2', 'u1-l3', 'u1-l4', 'u2-l1', 'u2-l2', 'u2-l3');
        ['u1', 'u2', 'u3'].forEach(ensureUnitUnlocked);
        unlockedMsg = '¡Buen dominio profesional! Desbloqueamos el Nivel 3 de tu ruta extensa de 8 niveles.';
      }
    } else {
      // Universitario (5 niveles)
      if (score >= 5) {
        level = 'avanzado';
        bonusXp = 150;
        autoComplete.push('u1-l1', 'u1-l2', 'u1-l3', 'u1-l4', 'u2-l1', 'u2-l2', 'u2-l3');
        ['u1', 'u2', 'u3'].forEach(ensureUnitUnlocked);
        unlockedMsg = '¡Dominas las bases! Desbloqueamos el Nivel 3 (Impuestos y Cuentas T) de tu ruta universitaria de 5 niveles.';
      } else if (score >= 3) {
        level = 'intermedio';
        bonusXp = 80;
        autoComplete.push('u1-l1', 'u1-l2', 'u1-l3', 'u1-l4');
        ['u1', 'u2'].forEach(ensureUnitUnlocked);
        unlockedMsg = '¡Buen nivel universitario! Completamos el Nivel 1 y arrancamos en el Nivel 2: Partida Doble.';
      }
    }

    state.placementDone = true;
    state.placementLevel = level;
    state.placementScore = score;
    state.progress.xp += bonusXp;
    autoComplete.forEach((id) => {
      if (!state.progress.completedLessons.includes(id)) state.progress.completedLessons.push(id);
    });
    saveState(state);

    s.summary = { kind: 'placement', score, total: s.steps.length, level, bonusXp, unlockedMsg, topicResults: s.topicResults };
    ui.screen = 'session-summary';
    render();
    return;
  }

  if (s.mode === 'lesson') {
    const alreadyDone = isLessonCompleted(s.lessonId);
    const xpEarned = alreadyDone ? Math.round(s.xpReward / 2) : s.xpReward;
    if (!alreadyDone) state.progress.completedLessons.push(s.lessonId);
    state.progress.xp += xpEarned;
    state.progress.hearts = state.progress.maxHearts;

    const units = buildCurriculum(state.profile);
    const unitIdx = units.findIndex((u) => u.lessons.some((l) => l.id === s.lessonId));
    const unit = units[unitIdx];
    const unitDone = unit ? unit.lessons.filter((l) => isLessonCompleted(l.id)).length : 0;
    const unitTotal = unit ? unit.lessons.length : 1;
    const unitCompleted = Boolean(unit && unitDone === unitTotal);
    const nextUnit = unitCompleted && unitIdx >= 0 && unitIdx + 1 < units.length ? units[unitIdx + 1] : null;
    const nextLessonInUnit = unit ? unit.lessons.find((l) => !isLessonCompleted(l.id)) : null;

    if (unit) ensureUnitUnlocked(unit.id);
    if (nextUnit) ensureUnitUnlocked(nextUnit.id);
    saveState(state);

    s.summary = {
      kind: 'lesson',
      title: s.title,
      correct: s.correctCount,
      total: s.exerciseCount,
      xpEarned,
      unitId: unit ? unit.id : null,
      unitNumber: unit ? unit.number : 1,
      unitTitle: unit ? unit.title : '',
      unitDone,
      unitTotal,
      nextLessonId: nextLessonInUnit ? nextLessonInUnit.id : null,
      nextLessonTitle: nextLessonInUnit ? nextLessonInUnit.title : null,
      completedUnitId: unitCompleted ? unit.id : null,
      completedUnitNumber: unitCompleted ? unit.number : null,
      nextUnitId: nextUnit ? nextUnit.id : null,
      nextUnitNumber: nextUnit ? nextUnit.number : null
    };
    ui.screen = 'session-summary';
    render();
    return;
  }

  const xpEarned = s.correctCount * 10 + 5;
  state.progress.xp += xpEarned;
  state.progress.practiceSolved += s.correctCount;
  saveState(state);
  s.summary = { kind: 'practice', title: s.title, correct: s.correctCount, total: s.exerciseCount, xpEarned };
  ui.screen = 'session-summary';
  render();
}

// ==================== SCREENS ====================

function renderOnboarding() {
  const d = ui.draft;
  const mascot = getMascotInfo(d.gender);
  const countryOpts = COUNTRIES.map((co) => `<option value="${co.code}" ${co.code === d.countryCode ? 'selected' : ''}>${esc(co.name)}</option>`).join('');
  const currencyOpts = CURRENCIES.map((cu) => `<option value="${esc(cu.symbol)}" ${cu.symbol === d.currency ? 'selected' : ''}>${esc(cu.label)}</option>`).join('');

  return `
    <div class="app-shell">
      <div class="main-scroll" style="padding-bottom: 28px; padding-top: calc(18px + var(--safe-top));">
        <div class="card pop-in" style="display:flex; flex-direction:column; gap:16px;">
          <div class="brand-row">
            <div class="brand-icon" style="width:44px; height:44px; border-radius:14px;">${ICONS.logo}</div>
            <div>
              <h1>ACCOUNTI Studio</h1>
              <p class="text-xs muted">Aprende Contaduría Privada (NIIF para PYMES)</p>
            </div>
          </div>

          <!-- Live Mascot Welcome Preview -->
          <div class="mascot-banner">
            <span class="mascot-float">${renderMascotSVG(d.gender, d.accentColor, 'happy', 76)}</span>
            <div style="min-width:0;">
              <div class="section-label">Tu mascota · ${esc(mascot.name)}</div>
              <p class="text-sm" style="font-weight:700; margin-top:2px;">${esc(mascot.title)}</p>
              <p class="text-xs muted" style="margin-top:2px;">${esc(mascot.greeting)}</p>
            </div>
          </div>

          <form id="onboarding-form" style="display:flex; flex-direction:column; gap:14px;">
            <div class="section-label">1. Tu perfil y mascota</div>

            <div class="field">
              <label for="ob-name">Nombre completo *</label>
              <input id="ob-name" class="input" type="text" required placeholder="Ej. Carlos Solís" value="${esc(d.name)}" />
            </div>

            <div class="field">
              <label>¿Quién se inscribe? (elige tu mascota)</label>
              ${renderGenderPickerHTML(d.gender, d.accentColor, 'ob')}
            </div>

            <div class="field">
              <label>Tu perfil de aprendizaje (define el largo y dificultad de tu ruta)</label>
              ${renderStudyTrackPickerHTML(d.studyTrack, 'ob')}
            </div>

            <div class="field">
              <label>Color de tu app</label>
              ${renderColorPickerHTML(d.accentColor, 'ob')}
            </div>

            <div class="grid-2">
              <div class="field">
                <label for="ob-birth">Fecha de nacimiento *</label>
                <input id="ob-birth" class="input" type="date" required value="${esc(d.birthDate)}" max="2020-12-31" min="1925-01-01" />
              </div>
              <div class="field">
                <label for="ob-country">País de origen *</label>
                <select id="ob-country" class="select">${countryOpts}</select>
              </div>
            </div>

            <div style="border-top:1px solid var(--border); padding-top:14px; display:flex; flex-direction:column; gap:12px;">
              <div class="section-label">2. Impuestos y moneda genérica</div>

              <div class="field">
                <label for="ob-currency">Moneda para ejercicios</label>
                <select id="ob-currency" class="select">${currencyOpts}</select>
              </div>

              <div class="grid-3-1">
                <div class="field">
                  <label for="ob-vat-name">Impuesto Valor Agregado</label>
                  <input id="ob-vat-name" class="input" type="text" required value="${esc(d.vatName)}" placeholder="IVA, IGV, ITBMS..." />
                </div>
                <div class="field">
                  <label for="ob-vat-rate">Tasa (%)</label>
                  <input id="ob-vat-rate" class="input tabular" type="number" step="0.5" min="0" max="50" required value="${esc(d.vatRate)}" />
                </div>
              </div>

              <div class="grid-3-1">
                <div class="field">
                  <label for="ob-inc-name">Impuesto de Renta</label>
                  <input id="ob-inc-name" class="input" type="text" required value="${esc(d.incomeTaxName)}" placeholder="ISR, Renta..." />
                </div>
                <div class="field">
                  <label for="ob-inc-rate">Tasa (%)</label>
                  <input id="ob-inc-rate" class="input tabular" type="number" step="0.5" min="0" max="60" required value="${esc(d.incomeTaxRate)}" />
                </div>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-full" style="margin-top:6px;">
              Continuar al diagnóstico
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderPlacementIntro() {
  const p = state.profile;
  const mascot = getMascotInfo(p.gender);
  const track = getStudyTrackInfo(p.studyTrack);
  return `
    <div class="app-shell">
      <div class="main-scroll" style="justify-content:center; padding-top:calc(20px + var(--safe-top));">
        <div class="card pop-in" style="display:flex; flex-direction:column; gap:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-row">
              <div class="brand-icon">${ICONS.logo}</div>
              <span class="brand-title">ACCOUNTI Studio</span>
            </div>
            <span class="tag-badge">${track.icon} ${esc(track.label)}</span>
          </div>

          <div class="mascot-banner">
            <span class="mascot-float">${renderMascotSVG(p.gender, p.accentColor, 'happy', 80)}</span>
            <div>
              <h1>¡Hola, ${esc(p.name.split(' ')[0])}!</h1>
              <p class="text-xs muted" style="margin-top:4px;">
                Soy <strong>${esc(mascot.name)}</strong>. Hagamos un test rápido de 5 preguntas ajustado a tu perfil <strong>${esc(track.label)} (${esc(track.levelLabel)})</strong>.
              </p>
            </div>
          </div>

          <div style="padding:12px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border); font-size:12.5px; display:flex; flex-direction:column; gap:4px;">
            <span>Ruta activa: <strong>${esc(track.label)} · ${track.levelsCount} niveles</strong> (${esc(track.levelLabel)})</span>
            <span>Ventas: <strong>${esc(p.vatName)} (${p.vatRate}%)</strong> · Renta: <strong>${esc(p.incomeTaxName)} (${p.incomeTaxRate}%)</strong></span>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <button id="btn-start-placement" class="btn btn-primary btn-full">
              ${ICONS.play}
              <span>Hacer test introductorio (2 min)</span>
            </button>
            <button id="btn-skip-placement" class="btn btn-secondary btn-full">
              Empezar desde el Nivel 1 (${esc(track.label)})
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTopBar() {
  const { vatName, vatRate } = state.profile;
  return `
    <header class="top-bar">
      <div class="brand-row">
        <div class="brand-icon">${ICONS.logo}</div>
        <div style="min-width:0;">
          <div class="brand-title">ACCOUNTI Studio</div>
          <div class="brand-sub">NIIF PYMES · ${esc(vatName)} ${vatRate}%</div>
        </div>
      </div>
      <div class="stats-row">
        <span class="stat-pill tabular" style="color:var(--warning)">${ICONS.flame} ${state.progress.streak}</span>
        <span class="stat-pill tabular" style="color:var(--primary)">${ICONS.bolt} ${state.progress.xp}</span>
        <span class="stat-pill tabular" style="color:var(--error)">${ICONS.heart} ${state.progress.hearts}</span>
      </div>
    </header>
  `;
}

function renderBottomNav() {
  const items = [
    { id: 'ruta', label: 'Ruta', icon: ICONS.ruta },
    { id: 'practica', label: 'Práctica', icon: ICONS.practica },
    { id: 'comics', label: 'Cómics', icon: ICONS.comics },
    { id: 'glosario', label: 'Glosario', icon: ICONS.glosario },
    { id: 'perfil', label: 'Perfil', icon: ICONS.perfil }
  ];
  return `
    <nav class="bottom-nav" aria-label="Navegación principal">
      ${items.map((it) => `
        <button data-tab="${it.id}" class="nav-item ${ui.tab === it.id ? 'active' : ''}">
          ${it.icon}
          <span>${it.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function renderRutaTab() {
  const units = buildCurriculum(state.profile);
  const all = getAllLessonsFlat();
  const done = all.filter((l) => isLessonCompleted(l.id)).length;
  const pct = all.length > 0 ? Math.round((done / all.length) * 100) : 0;
  const completedUnitsCount = units.filter((u) => u.lessons.every((l) => isLessonCompleted(l.id))).length;
  const rank = getRankInfo(state.progress.xp);
  const mascot = getMascotInfo(state.profile.gender);
  const accent = state.profile.accentColor || '#0f766e';
  const { vatName } = getTaxCtx(state.profile);
  const track = getStudyTrackInfo(state.profile.studyTrack);

  // Determine the current active unit on the path
  const firstIncompleteUnit = units.find((u) => !u.lessons.every((l) => isLessonCompleted(l.id))) || units[units.length - 1];
  const shortTitles = {
    u1: 'Cimientos',
    u2: 'Partida Doble',
    u3: `${vatName} y Mayor`,
    u4: 'Estados NIIF',
    u5: 'Ajustes y PPE',
    u6: 'Cartera y Planilla',
    u7: 'Flujos y Provisiones',
    u8: 'Imp. Diferido y Ratios'
  };

  // Free-standing animated characters (no boxes!) doing different things along the trail (supports 3, 5, or 8 levels)
  const stopCharacters = [
    {
      svg: renderMascotActivitySVG(state.profile.gender, accent, 'writing', 110),
      caption: `${mascot.name} toma apuntes`,
      altAnim: false
    },
    {
      svg: renderCalcBuddySVG(90, 'happy'),
      caption: 'Calcu verifica el cuadre',
      altAnim: true
    },
    {
      svg: renderMascotActivitySVG(state.profile.gender, accent, 'calculating', 110),
      caption: `${mascot.name} calcula el ${vatName}`,
      altAnim: false
    },
    {
      svg: renderLedgerBuddySVG(86),
      caption: 'Librito ordena los Estados',
      altAnim: true
    },
    {
      svg: renderMascotActivitySVG(state.profile.gender, accent, 'balancing', 110),
      caption: `${mascot.name} ajusta cierres`,
      altAnim: false
    },
    {
      svg: renderScaleBuddySVG(92),
      caption: 'Balancín revisa planilla',
      altAnim: true
    },
    {
      svg: `<div style="display:flex; align-items:flex-end; gap:0;">${renderCalcBuddySVG(74, 'happy')}${renderCoinBuddySVG(64)}</div>`,
      caption: 'Calcu y Monedita: ¡Flujo!',
      altAnim: false
    },
    {
      svg: `<div style="display:flex; align-items:flex-end; gap:0;">${renderMascotActivitySVG(state.profile.gender, accent, 'celebrating', 100)}${renderLedgerBuddySVG(60)}</div>`,
      caption: '¡Cima Maestra NIIF!',
      altAnim: true
    }
  ];

  const ringRadius = 43;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return `
    <div class="journey-header pop-in">
      <div class="journey-header-top">
        <div>
          <div class="section-label">Perfil ${esc(track.label)} · ${esc(track.levelLabel)}</div>
          <h1 style="margin-top:2px;">Hola, ${esc(state.profile.name.split(' ')[0])}</h1>
        </div>
        <button id="btn-switch-track-shortcut" type="button" class="tag-badge" style="border:none; cursor:pointer;" title="Cambiar perfil académico">
          ${track.icon} ${completedUnitsCount}/${units.length} niveles
        </button>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="text-xs muted tabular" style="font-weight:800;">${pct}% · ${esc(rank.title)}</span>
      </div>
    </div>

    ${ui.pathNotice ? `
      <div class="path-lock-toast">
        <div style="flex-shrink:0;">${renderMascotSVG(state.profile.gender, accent, 'encourage', 42)}</div>
        <div style="flex:1; min-width:0;">${esc(ui.pathNotice)}</div>
        <button id="btn-dismiss-path-notice" type="button" style="background:none; border:none; font-weight:900; cursor:pointer; color:var(--text-muted);">✕</button>
      </div>
    ` : ''}

    <div class="journey-canvas pop-in">
      ${buildJourneyTrailSVG(units.length)}

      ${units.map((u, idx) => {
        const unitDone = u.lessons.filter((l) => isLessonCompleted(l.id)).length;
        const unitTotal = u.lessons.length;
        const unitCompleted = unitDone === unitTotal;
        const accessible = isUnitAccessible(u, units);
        const isCurrent = u.id === firstIncompleteUnit.id && !unitCompleted;
        const needsFirstUnlock = u.number === 1 && !isUnitEntered('u1') && unitDone === 0;
        const progressRatio = unitTotal > 0 ? unitDone / unitTotal : 0;
        const dashOffset = ringCircumference * (1 - progressRatio);
        const alignRight = idx % 2 === 1;
        const isLastStop = idx === units.length - 1;
        const charInfo = isLastStop && units.length < 8
          ? {
              svg: `<div style="display:flex; align-items:flex-end; gap:0;">${renderMascotActivitySVG(state.profile.gender, accent, 'celebrating', 98)}${renderCoinBuddySVG(58)}</div>`,
              caption: `¡Meta ${track.label}!`,
              altAnim: true
            }
          : stopCharacters[idx] || stopCharacters[0];
        const nodeState = unitCompleted ? 'done' : accessible ? 'active' : 'locked';

        return `
          <div class="journey-stop ${alignRight ? 'align-right' : ''}">
            <div class="path-node-col">
              ${isCurrent ? `
                <div class="path-callout">
                  ${needsFirstUnlock ? '🔓 Desbloquear Nivel 1' : unitDone === 0 ? `¡Empezar Nivel ${u.number}!` : '¡Continuar!'}
                </div>
              ` : ''}

              <div class="path-node-ring-wrap">
                <svg class="path-node-ring" viewBox="0 0 98 98" aria-hidden="true">
                  <circle cx="49" cy="49" r="${ringRadius}" fill="none" stroke="var(--border)" stroke-width="5" opacity="0.65"/>
                  ${progressRatio > 0 ? `
                    <circle
                      cx="49" cy="49" r="${ringRadius}"
                      fill="none"
                      stroke="${unitCompleted ? 'var(--success)' : 'var(--primary)'}"
                      stroke-width="5.5"
                      stroke-linecap="round"
                      stroke-dasharray="${ringCircumference.toFixed(1)}"
                      stroke-dashoffset="${dashOffset.toFixed(1)}"
                    />
                  ` : ''}
                </svg>

                <button
                  type="button"
                  data-open-unit="${u.id}"
                  data-unit-accessible="${accessible ? '1' : '0'}"
                  class="open-unit-btn path-node ${nodeState}"
                  aria-label="Nivel ${u.number}: ${esc(u.title)}"
                >
                  ${renderUnitNodeIconSVG(u.number, !accessible)}
                  ${unitCompleted ? `<span class="path-node-star" aria-label="Nivel completado">★</span>` : ''}
                </button>
              </div>

              <div class="path-node-label">
                <span class="path-node-title">Nivel ${u.number} · ${esc(shortTitles[u.id] || u.title)}</span>
                <span class="path-node-sub">
                  ${unitCompleted ? 'Completado ✓' : accessible ? `${unitDone}/${unitTotal} lecciones` : 'Bloqueado'}
                </span>
                <div class="path-dots" aria-hidden="true">
                  ${u.lessons.map((l) => {
                    const lDone = isLessonCompleted(l.id);
                    const lNext = !lDone && accessible && l.id === getNextLessonId();
                    return `<span class="path-dot ${lDone ? 'done' : lNext ? 'next' : ''}"></span>`;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="path-char-col">
              <div class="path-char-free ${charInfo.altAnim ? 'alt' : ''}">${charInfo.svg}</div>
              <span class="path-char-caption">${esc(charInfo.caption)}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderUnitDetailView() {
  const units = buildCurriculum(state.profile);
  const unit = units.find((u) => u.id === ui.activeUnitId) || units[0];
  const unitDone = unit.lessons.filter((l) => isLessonCompleted(l.id)).length;
  const unitCompleted = unitDone === unit.lessons.length;
  const unitPct = Math.round((unitDone / unit.lessons.length) * 100);
  const nextId = getNextLessonId();
  const accent = state.profile.accentColor || '#0f766e';
  const mascot = getMascotInfo(state.profile.gender);

  const buddyByUnit = {
    u1: renderLedgerBuddySVG(74),
    u2: renderScaleBuddySVG(78),
    u3: renderCalcBuddySVG(78, 'happy'),
    u4: renderCoinBuddySVG(72),
    u5: renderLedgerBuddySVG(74),
    u6: renderScaleBuddySVG(78),
    u7: renderCalcBuddySVG(78, 'happy'),
    u8: renderCoinBuddySVG(74)
  };
  const activityByUnit = {
    u1: 'writing',
    u2: 'balancing',
    u3: 'calculating',
    u4: 'celebrating',
    u5: 'writing',
    u6: 'balancing',
    u7: 'calculating',
    u8: 'celebrating'
  };

  return `
    <div class="app-shell">
      <header class="top-bar">
        <button id="btn-close-unit-detail" aria-label="Volver a la ruta" style="background:none; border:none; padding:6px; cursor:pointer; color:var(--text); display:flex; align-items:center; gap:4px; font-weight:700;">
          ${ICONS.back}
          <span class="text-sm">Ruta</span>
        </button>
        <span class="tag-badge tabular">Nivel ${unit.number} · ${unitDone}/${unit.lessons.length}</span>
      </header>

      <main class="main-scroll" style="padding-bottom: calc(36px + var(--safe-bottom));">
        <div class="level-detail-hero pop-in">
          <div class="level-detail-duo">
            <span class="path-char-free">${renderMascotActivitySVG(state.profile.gender, accent, activityByUnit[unit.id] || 'writing', 108)}</span>
            <span class="path-char-free alt">${buddyByUnit[unit.id] || renderCalcBuddySVG(76, 'happy')}</span>
          </div>
          <div class="section-label">Nivel ${unit.number} · ${esc(unit.badge)}</div>
          <h1>${esc(unit.title)}</h1>
          <p class="text-xs muted" style="max-width:300px;">${esc(unit.subtitle)}</p>
          <div style="width:100%; max-width:290px; display:flex; align-items:center; gap:8px; margin-top:4px;">
            <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${unitPct}%"></div></div>
            <span class="text-xs muted tabular" style="font-weight:800;">${unitPct}%</span>
          </div>
          <p class="text-xs" style="color:var(--primary); font-weight:700; margin-top:2px;">
            ${esc(mascot.name)}: "${unitCompleted ? '¡Nivel conquistado! Puedes repasar o abrir tu infografía.' : 'Completa estas lecciones paso a paso para ganar este nivel.'}"
          </p>
        </div>

        <section class="card-flush pop-in">
          <div class="lesson-list">
            ${unit.lessons.map((l, idx) => {
              const completed = isLessonCompleted(l.id);
              const unlocked = isLessonUnlocked(l.id);
              const isNext = l.id === nextId && !completed;
              return `
                <button
                  data-start-lesson="${l.id}"
                  ${unlocked ? '' : 'disabled'}
                  class="start-lesson-btn lesson-card ${isNext ? 'is-next' : ''} ${completed ? 'is-done' : ''}"
                >
                  <div class="lesson-badge ${completed ? 'done' : unlocked ? 'unlocked' : 'locked'}">
                    ${completed ? ICONS.check : unlocked ? `${unit.number}.${idx + 1}` : ICONS.lock}
                  </div>
                  <div style="flex:1; min-width:0;">
                    <div style="font-weight:700; font-size:14px;">${esc(l.title)}</div>
                    <div class="text-xs muted" style="margin-top:2px;">
                      ${l.duration} · ${completed ? 'Completada ✓' : isNext ? 'Siguiente paso' : unlocked ? 'Disponible' : 'Completa la anterior'}
                    </div>
                  </div>
                  <span class="text-xs muted tabular" style="font-weight:700;">+${l.xp} XP</span>
                </button>
              `;
            }).join('')}

            <button data-open-infographic="${unit.id}" class="open-infographic-btn unit-info-btn ${unitCompleted ? 'completed' : ''}">
              <span style="display:flex; align-items:center; gap:8px;">
                ${ICONS.infographic}
                <span>Infografía Maestra · Nivel ${unit.number}</span>
              </span>
              <span class="text-xs">${unitCompleted ? 'Desbloqueada ✓' : 'Ver guía →'}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  `;
}

function renderComicsTab() {
  const comics = buildComics(state.profile);
  const readList = state.progress.readComics || [];

  return `
    <section class="card pop-in" style="display:flex; align-items:center; gap:12px;">
      ${renderMascotSVG(state.profile.gender, state.profile.accentColor, 'happy', 62)}
      <div>
        <div class="section-label">Historietas de la Vida Real</div>
        <h1 style="margin-top:2px;">Cómics Contables</h1>
        <p class="text-xs muted" style="margin-top:2px;">
          Aprende cómo funciona la contabilidad en situaciones reales. Leídos: <strong>${readList.length}/${comics.length}</strong>.
        </p>
      </div>
    </section>

    ${comics.map((co) => {
      const isRead = readList.includes(co.id);
      return `
        <button data-open-comic="${co.id}" class="open-comic-btn comic-card pop-in ${isRead ? 'read' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; width:100%;">
            <span class="tag-badge ${isRead ? 'success' : ''}">${esc(co.episode)} · ${esc(co.tag)}</span>
            <span class="text-xs muted tabular" style="font-weight:700;">${isRead ? 'Leído ✓' : `+${co.xp} XP`}</span>
          </div>
          <h2 style="margin-top:2px;">${esc(co.title)}</h2>
          <p class="text-xs muted">${esc(co.subtitle)}</p>
          <div style="font-size:12px; font-weight:800; color:var(--primary); margin-top:2px;">Leer historieta (4 viñetas) →</div>
        </button>
      `;
    }).join('')}
  `;
}

function renderComicReader() {
  const comics = buildComics(state.profile);
  const comic = comics.find((c) => c.id === ui.activeComicId) || comics[0];
  const readList = state.progress.readComics || [];
  const isRead = readList.includes(comic.id);

  return `
    <div class="app-shell">
      <header class="top-bar">
        <button id="btn-close-comic" aria-label="Volver a cómics" style="background:none; border:none; padding:6px; cursor:pointer; color:var(--text); display:flex; align-items:center; gap:4px; font-weight:700;">
          ${ICONS.back}
          <span class="text-sm">Cómics</span>
        </button>
        <span class="tag-badge neutral">${esc(comic.episode)}</span>
      </header>

      <main class="main-scroll" style="padding-bottom: calc(36px + var(--safe-bottom));">
        <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
          <div>
            <span class="tag-badge">${esc(comic.tag)}</span>
            <h1 style="margin-top:6px;">${esc(comic.title)}</h1>
            <p class="text-xs muted" style="margin-top:2px;">${esc(comic.subtitle)}</p>
          </div>

          ${comic.panels.map((p, idx) => `
            <article class="comic-panel">
              <div class="comic-caption">${idx + 1}. ${esc(p.caption)}</div>
              ${renderComicPanelSVG(p, state.profile)}
              <div class="comic-bubble">
                <div class="comic-speaker">${esc(p.speaker)}</div>
                <div>"${esc(p.bubble)}"</div>
              </div>
            </article>
          `).join('')}

          <div class="comic-moral">
            <strong style="color:var(--primary);">Moraleja Contable (NIIF para PYMES)</strong>
            <p class="text-sm">${esc(comic.moral)}</p>
          </div>

          ${!isRead
            ? `<button id="btn-mark-comic-read" data-comic-id="${comic.id}" data-comic-xp="${comic.xp}" class="btn btn-success btn-full">¡Entendido! Marcar como leído (+${comic.xp} XP)</button>`
            : `<button id="btn-close-comic-bottom" class="btn btn-primary btn-full">Volver a los Cómics</button>`}
        </div>
      </main>
    </div>
  `;
}

function renderInfographicView() {
  const info = renderUnitInfographic(ui.activeInfographicUnitId || 'u1', state.profile);
  return `
    <div class="app-shell">
      <header class="top-bar no-print">
        <button id="btn-close-infographic" aria-label="Volver a la ruta" style="background:none; border:none; padding:6px; cursor:pointer; color:var(--text); display:flex; align-items:center; gap:4px; font-weight:700;">
          ${ICONS.back}
          <span class="text-sm">Ruta</span>
        </button>
        <div style="display:flex; align-items:center; gap:8px;">
          <button id="btn-print-infographic" type="button" class="btn btn-secondary" style="min-height:32px; padding:4px 10px; font-size:12px;">Imprimir / PDF</button>
          <span class="tag-badge">Unidad ${info.unitNumber}</span>
        </div>
      </header>

      <main class="main-scroll" style="padding-bottom: calc(36px + var(--safe-bottom));">
        <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
          ${info.html}
          <button id="btn-close-infographic-bottom" class="btn btn-primary btn-full no-print">Volver a la Ruta</button>
        </div>
      </main>
    </div>
  `;
}

function renderPracticaTab() {
  const { vatName, vatRate, incomeTaxName, incomeTaxRate, currency, gender, accentColor, studyTrack } = state.profile;
  const track = getStudyTrackInfo(studyTrack);
  const trackFocus =
    track.id === 'colegial'
      ? `• Ecuación contable con ejemplos cotidianos.<br/>• Asientos básicos de 2 líneas y cálculo sencillo de ganancias.<br/>• Introducción práctica al ${esc(vatName)} (${vatRate}%).`
      : track.id === 'profesional'
        ? `• Asientos compuestos de 3–4 cuentas con ${esc(vatName)} (${vatRate}%) y cobro mixto.<br/>• Planilla y retenciones (Sec. 28), depreciación PPE (Sec. 17) y deterioro de cartera.<br/>• Conciliación fiscal de ${esc(incomeTaxName)} (${incRateSafe(incomeTaxRate)}%) con partidas no deducibles.`
        : `• Construcción de asientos de diario cuadrados (Debe = Haber) con ${esc(vatName)} (${vatRate}%).<br/>• Ajustes de depreciación (Sec. 17) y compras/ventas al crédito.<br/>• Cálculo de Utilidad Neta aplicando ${esc(incomeTaxName)} (${incomeTaxRate}%) bajo NIIF para PYMES.`;

  function incRateSafe(v) {
    return Number(v) >= 0 ? Number(v) : 25;
  }

  return `
    <section class="card pop-in" style="display:flex; flex-direction:column; gap:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div style="display:flex; align-items:center; gap:10px;">
          ${renderMascotSVG(gender, accentColor, 'idle', 58)}
          <div>
            <div class="section-label">${track.icon} Perfil ${esc(track.label)} · ${esc(track.levelLabel)}</div>
            <h1 style="margin-top:2px;">Práctica Libre</h1>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="tabular" style="font-size:22px; font-weight:800; color:var(--primary); line-height:1;">${state.progress.practiceSolved}</div>
          <div class="text-xs muted">Resueltos</div>
        </div>
      </div>

      <p class="text-sm muted">
        Rondas rápidas de 3 ejercicios calibrados a nivel <strong>${esc(track.label)} (${esc(track.levelLabel)})</strong> con <strong>${esc(vatName)} ${vatRate}%</strong> y <strong>${esc(incomeTaxName)} ${incomeTaxRate}%</strong> en moneda <strong>${esc(currency.trim())}</strong>.
      </p>

      <button id="btn-start-practice" class="btn btn-primary btn-full">
        ${ICONS.play}
        <span>Iniciar ronda de 3 ejercicios</span>
      </button>

      <button id="btn-retake-placement" class="btn btn-secondary btn-full">
        Repetir test de nivelación (${esc(track.label)})
      </button>
    </section>

    <section class="card pop-in" style="display:flex; flex-direction:column; gap:8px;">
      <h2>Qué entrenas en nivel ${esc(track.label)}</h2>
      <div class="text-sm muted" style="line-height:1.55;">${trackFocus}</div>
    </section>
  `;
}

function renderGlosarioTab() {
  const categories = ['Todos', 'Situación Financiera', 'Rendimiento', 'Clasificación', 'Ciclo Contable', 'Estado Financiero', 'Principio NIIF', 'Impuestos'];
  const q = ui.glossarySearch.trim().toLowerCase();
  const filtered = GLOSSARY.filter((g) => {
    const matchCat = ui.glossaryFilter === 'Todos' || g.element === ui.glossaryFilter || (ui.glossaryFilter === 'Ciclo Contable' && g.element === 'Método Contable');
    const matchQ = !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.section.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return `
    <section class="card pop-in" style="display:flex; flex-direction:column; gap:10px;">
      <h1>Glosario NIIF PYMES</h1>
      <input id="glossary-search" class="input" type="text" placeholder="Buscar término (Corriente, Devengo, Sección 4...)" value="${esc(ui.glossarySearch)}" />
      <div class="pill-strip">
        ${categories.map((cat) => `<button data-gcat="${esc(cat)}" class="gcat-btn chip ${ui.glossaryFilter === cat ? 'active' : ''}" style="white-space:nowrap;">${esc(cat)}</button>`).join('')}
      </div>
    </section>

    ${filtered.map((item) => `
      <article class="card pop-in" style="display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <h2>${esc(item.term)}</h2>
          <span class="tag-badge neutral" style="flex-shrink:0;">${esc(item.section)}</span>
        </div>
        <p class="text-sm muted">${esc(item.def)}</p>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="tag-badge">${esc(item.element)}</span>
          <span class="text-xs muted">${esc(item.nature)}</span>
        </div>
      </article>
    `).join('') || `<div class="card text-sm muted" style="text-align:center;">Sin resultados para ese filtro.</div>`}
  `;
}

function renderPerfilTab() {
  const p = state.profile;
  const age = computeAge(p.birthDate);
  const rank = getRankInfo(state.progress.xp);
  const mascot = getMascotInfo(p.gender);
  const countryOpts = COUNTRIES.map((co) => `<option value="${co.code}" ${co.code === p.countryCode ? 'selected' : ''}>${esc(co.name)}</option>`).join('');
  const currencyOpts = CURRENCIES.map((cu) => `<option value="${esc(cu.symbol)}" ${cu.symbol === p.currency ? 'selected' : ''}>${esc(cu.label)}</option>`).join('');

  return `
    <section class="card pop-in" style="display:flex; flex-direction:column; gap:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div class="section-label">Nivel ${rank.level} · ${esc(rank.title)}</div>
          <h1 style="margin-top:2px;">Perfil, Color y Mascota</h1>
        </div>
        <span class="tag-badge neutral">${isNativeAndroid() ? 'Android App' : 'Web / PWA'}</span>
      </div>

      <div class="mascot-banner">
        <span class="mascot-float">${renderMascotSVG(p.gender, p.accentColor, 'happy', 70)}</span>
        <div>
          <div style="font-weight:800; font-size:14px;">${esc(mascot.name)}</div>
          <div class="text-xs muted">${esc(mascot.title)}</div>
        </div>
      </div>

      ${ui.profileSavedNotice ? `<div class="feedback-banner ok"><strong style="color:var(--success)">Cambios guardados.</strong> Tu perfil, mascota y tasas se actualizaron.</div>` : ''}

      <form id="profile-form" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field">
          <label for="st-name">Nombre</label>
          <input id="st-name" class="input" type="text" required value="${esc(p.name)}" />
        </div>

        <div class="field">
          <label>Mascota</label>
          ${renderGenderPickerHTML(p.gender, p.accentColor, 'st')}
        </div>

        <div class="field">
          <label>Perfil de aprendizaje (cambia largo de la ruta y dificultad)</label>
          ${renderStudyTrackPickerHTML(p.studyTrack, 'st')}
        </div>

        <div class="field">
          <label>Color de la app</label>
          ${renderColorPickerHTML(p.accentColor, 'st')}
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="st-birth">Nacimiento ${age !== null ? `(${age} años)` : ''}</label>
            <input id="st-birth" class="input" type="date" required value="${esc(p.birthDate)}" />
          </div>
          <div class="field">
            <label for="st-country">País de origen</label>
            <select id="st-country" class="select">${countryOpts}</select>
          </div>
        </div>

        <div class="field">
          <label for="st-currency">Moneda genérica</label>
          <select id="st-currency" class="select">${currencyOpts}</select>
        </div>

        <div class="grid-3-1">
          <div class="field">
            <label for="st-vat-name">Impuesto Valor Agregado</label>
            <input id="st-vat-name" class="input" type="text" required value="${esc(p.vatName)}" />
          </div>
          <div class="field">
            <label for="st-vat-rate">Tasa (%)</label>
            <input id="st-vat-rate" class="input tabular" type="number" step="0.5" min="0" max="50" required value="${esc(p.vatRate)}" />
          </div>
        </div>

        <div class="grid-3-1">
          <div class="field">
            <label for="st-inc-name">Impuesto de Renta</label>
            <input id="st-inc-name" class="input" type="text" required value="${esc(p.incomeTaxName)}" />
          </div>
          <div class="field">
            <label for="st-inc-rate">Tasa (%)</label>
            <input id="st-inc-rate" class="input tabular" type="number" step="0.5" min="0" max="60" required value="${esc(p.incomeTaxRate)}" />
          </div>
        </div>

        <div class="field">
          <label for="st-theme">Modo de pantalla</label>
          <select id="st-theme" class="select">
            <option value="system" ${state.settings.theme === 'system' ? 'selected' : ''}>Automático (tema del teléfono)</option>
            <option value="light" ${state.settings.theme === 'light' ? 'selected' : ''}>Claro</option>
            <option value="dark" ${state.settings.theme === 'dark' ? 'selected' : ''}>Oscuro</option>
          </select>
        </div>

        <label style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; font-size:13.5px;">
          <span>Sonidos de retroalimentación</span>
          <input id="st-sound" type="checkbox" ${state.settings.sound ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--primary);" />
        </label>

        <label style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; font-size:13.5px;">
          <span>Vibración háptica (Android)</span>
          <input id="st-haptics" type="checkbox" ${state.settings.haptics ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--primary);" />
        </label>

        <button type="submit" class="btn btn-primary btn-full">Guardar cambios</button>
      </form>

      <div style="border-top:1px solid var(--border); padding-top:10px; display:flex; justify-content:space-between; align-items:center;">
        <span class="text-xs muted">Ecosistema ACCOUNTI · v1.1</span>
        <button id="btn-reset-all" type="button" class="btn-danger-link">Reiniciar progreso</button>
      </div>
    </section>
  `;
}

// ==================== INTERACTIVE EXERCISE RENDERER ====================

function renderStepBody(step) {
  const s = ui.session;
  const { c } = getTaxCtx(state.profile);

  if (step.type === 'concept') {
    const hasBullets = Array.isArray(step.bullets) && step.bullets.length > 0;
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; align-items:center; gap:10px;">
          ${renderMascotSVG(state.profile.gender, state.profile.accentColor, 'idle', 54)}
          <span class="tag-badge">${esc(step.tag)}</span>
        </div>
        <h1>${esc(step.title)}</h1>
        <p class="text-sm muted">${step.body}</p>
        ${step.visualId ? renderVisualGuide(step.visualId, s.input, c) : ''}
        ${hasBullets ? `
          <div class="card" style="display:flex; flex-direction:column; gap:10px;">
            ${step.bullets.map((b) => `<div class="text-sm">• ${b}</div>`).join('')}
          </div>
        ` : ''}
        ${step.tip ? `<div class="tip-box"><strong>Tip NIIF:</strong> ${esc(step.tip)}</div>` : ''}
      </div>
    `;
  }

  if (step.type === 'mcq') {
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:12px;">
        <div class="section-label">${step.topic ? esc(step.topic) : 'Selección Única'}</div>
        <h1>${esc(step.prompt)}</h1>
        <div style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
          ${step.options.map((opt, idx) => {
            const selected = s.input.selectedIndex === idx;
            let cls = selected ? 'selected' : '';
            if (s.checked) {
              if (idx === step.correctIndex) cls = 'correct';
              else if (selected) cls = 'wrong';
            }
            return `
              <button data-mcq="${idx}" ${s.checked ? 'disabled' : ''} class="mcq-btn option-tile ${cls}">
                <span class="option-index">${idx + 1}</span>
                <span class="text-sm">${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (step.type === 'equation') {
    const eq = step.equation;
    const renderBox = (label, val) => `
      <div class="eq-box ${val === null ? 'missing' : ''}">
        <div class="text-xs muted">${label}</div>
        <div class="tabular" style="font-weight:800; font-size:15px; margin-top:4px;">
          ${val === null ? (s.input.selectedValue !== null ? fmtMoney(s.input.selectedValue, c) : '?') : fmtMoney(val, c)}
        </div>
      </div>
    `;
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
        <div class="section-label">Ecuación Contable</div>
        <h1>${esc(step.prompt)}</h1>
        <div class="eq-row">
          ${renderBox('Activo', eq.activo)}
          <strong>=</strong>
          ${renderBox('Pasivo', eq.pasivo)}
          <strong>+</strong>
          ${renderBox('Patrimonio', eq.patrimonio)}
        </div>
        <div class="grid-2">
          ${step.choices.map((val) => {
            const selected = Number(s.input.selectedValue) === Number(val);
            let cls = selected ? 'selected' : '';
            if (s.checked) {
              if (Number(val) === Number(step.answer)) cls = 'correct';
              else if (selected) cls = 'wrong';
            }
            return `<button data-eq="${val}" ${s.checked ? 'disabled' : ''} class="eq-btn option-tile ${cls} tabular" style="justify-content:center; font-weight:800;">${fmtMoney(val, c)}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (step.type === 'classify') {
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:12px;">
        <div class="section-label">Clasificación de Cuentas</div>
        <h1>${esc(step.prompt)}</h1>
        ${step.items.map((item, idx) => {
          const chosen = s.input.assignments[idx];
          const isOk = s.checked && chosen === item.answer;
          const isBad = s.checked && chosen !== item.answer;
          return `
            <div class="card" style="padding:12px; border-color:${isOk ? 'var(--success)' : isBad ? 'var(--error)' : 'var(--border)'}; display:flex; flex-direction:column; gap:10px;">
              <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
                <strong class="text-sm">${esc(item.label)}</strong>
                ${s.checked ? `<span class="text-xs" style="font-weight:700; color:${isOk ? 'var(--success)' : 'var(--error)'}">${isOk ? 'Correcto' : 'Es: ' + esc(item.answer)}</span>` : ''}
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                ${step.categories.map((cat) => `
                  <button data-cidx="${idx}" data-ccat="${esc(cat)}" ${s.checked ? 'disabled' : ''} class="classify-btn chip ${chosen === cat ? 'active' : ''}">${esc(cat)}</button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (step.type === 'journal') {
    const rows = s.input.rows;
    const totalDebe = r2(rows.filter((r) => r.side === 'debe').reduce((a, r) => a + (Number(r.amount) || 0), 0));
    const totalHaber = r2(rows.filter((r) => r.side === 'haber').reduce((a, r) => a + (Number(r.amount) || 0), 0));
    const balanced = totalDebe > 0 && Math.abs(totalDebe - totalHaber) <= 0.01;

    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span class="section-label">Asiento de Diario</span>
          <span id="j-balance-badge" class="tag-badge ${balanced ? 'success' : 'neutral'}">${balanced ? 'Cuadrado ✓' : 'Debe ≠ Haber'}</span>
        </div>

        <div class="card" style="padding:13px; display:flex; flex-direction:column; gap:6px;">
          <strong class="text-sm">${esc(step.prompt)}</strong>
          <span class="text-xs muted">Pista: ${esc(step.hint)}</span>
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
          <span id="j-chip-row-label" class="text-xs muted">Toca monto (fila ${s.input.activeRow + 1}):</span>
          ${step.amountChips.map((chip) => `<button data-chip="${chip}" ${s.checked ? 'disabled' : ''} class="chip-btn chip tabular">${fmtMoney(chip, c)}</button>`).join('')}
        </div>

        ${rows.map((row, idx) => `
          <div data-jrow="${idx}" class="jrow ${s.input.activeRow === idx ? 'active' : ''}">
            <div class="field">
              <label>Cuenta #${idx + 1}</label>
              <select data-jacc="${idx}" ${s.checked ? 'disabled' : ''} class="jacc-select select">
                <option value="">-- Selecciona cuenta --</option>
                ${step.accounts.map((acc) => `<option value="${esc(acc)}" ${row.account === acc ? 'selected' : ''}>${esc(acc)}</option>`).join('')}
              </select>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Lado</label>
                <div class="side-toggle">
                  <button type="button" data-jside="${idx}" data-val="debe" ${s.checked ? 'disabled' : ''} class="jside-btn side-btn ${row.side === 'debe' ? 'active' : ''}">Debe</button>
                  <button type="button" data-jside="${idx}" data-val="haber" ${s.checked ? 'disabled' : ''} class="jside-btn side-btn ${row.side === 'haber' ? 'active' : ''}">Haber</button>
                </div>
              </div>
              <div class="field">
                <label>Monto (${esc(c.trim())})</label>
                <input type="number" inputmode="decimal" step="0.01" min="0" data-jamt="${idx}" ${s.checked ? 'disabled' : ''} value="${esc(row.amount)}" placeholder="0" class="jamt-input input tabular" />
              </div>
            </div>
          </div>
        `).join('')}

        <div class="card" style="padding:12px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div class="text-xs tabular" style="display:flex; gap:14px;">
            <span>Debe: <strong id="j-total-debe">${fmtMoney(totalDebe, c)}</strong></span>
            <span>Haber: <strong id="j-total-haber">${fmtMoney(totalHaber, c)}</strong></span>
          </div>
          ${!s.checked && rows.length < 4 ? `<button type="button" id="btn-add-jrow" style="background:none; border:none; color:var(--primary); font-weight:800; font-size:12.5px; cursor:pointer;">+ Línea</button>` : ''}
        </div>

        ${s.checked && !s.isCorrect ? `
          <div class="card" style="padding:12px; font-size:12.5px; display:flex; flex-direction:column; gap:4px;">
            <strong>Asiento correcto esperado:</strong>
            ${step.expected.map((e) => `<div style="display:flex; justify-content:space-between;" class="tabular"><span>${e.side === 'haber' ? '&nbsp;&nbsp;&nbsp;' : ''}${esc(e.account)}</span><strong>${e.side.toUpperCase()}: ${fmtMoney(e.amount, c)}</strong></div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if (step.type === 'taccount') {
    const sumDebe = r2(step.debeItems.reduce((a, b) => a + b.amount, 0));
    const sumHaber = r2(step.haberItems.reduce((a, b) => a + b.amount, 0));
    const correctVal = `${step.expectedBalance}-${step.expectedSide}`;
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
        <div class="section-label">Mayorización · Cuenta T</div>
        <h1>${esc(step.prompt)}</h1>
        <div class="t-box">
          <div class="t-title">${esc(step.accountName)}</div>
          <div class="t-cols">
            <div class="t-col">
              <div class="section-label">Debe</div>
              ${step.debeItems.map((it) => `<div class="text-xs tabular" style="display:flex; justify-content:space-between; gap:4px;"><span class="muted">${esc(it.desc)}</span><strong>${fmtMoney(it.amount, c)}</strong></div>`).join('')}
              <div class="text-xs tabular" style="border-top:1px solid var(--border); padding-top:6px; display:flex; justify-content:space-between;"><strong>Total</strong><strong>${fmtMoney(sumDebe, c)}</strong></div>
            </div>
            <div class="t-col">
              <div class="section-label">Haber</div>
              ${step.haberItems.map((it) => `<div class="text-xs tabular" style="display:flex; justify-content:space-between; gap:4px;"><span class="muted">${esc(it.desc)}</span><strong>${fmtMoney(it.amount, c)}</strong></div>`).join('')}
              <div class="text-xs tabular" style="border-top:1px solid var(--border); padding-top:6px; display:flex; justify-content:space-between;"><strong>Total</strong><strong>${fmtMoney(sumHaber, c)}</strong></div>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${step.choices.map((ch) => {
            const selected = s.input.selectedValue === ch.value;
            let cls = selected ? 'selected' : '';
            if (s.checked) {
              if (ch.value === correctVal) cls = 'correct';
              else if (selected) cls = 'wrong';
            }
            return `<button data-tacc="${esc(ch.value)}" ${s.checked ? 'disabled' : ''} class="tacc-btn option-tile ${cls} tabular" style="font-weight:700;">${esc(ch.label)}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (step.type === 'statement') {
    return `
      <div class="pop-in" style="display:flex; flex-direction:column; gap:14px;">
        <div class="section-label">Estado Financiero NIIF PYMES</div>
        <h1>${esc(step.prompt)}</h1>
        <div class="card-flush">
          <div style="padding:11px 14px; font-weight:800; font-size:12px; text-transform:uppercase; color:var(--primary);">${esc(step.statementTitle)}</div>
          ${step.rows.map((r) => {
            const bold = r.kind === 'subtotal' || r.kind === 'missing-total';
            const missing = r.value === null;
            return `
              <div class="stmt-row ${bold ? 'bold' : ''}">
                <span>${esc(r.label)}</span>
                <span class="tabular ${missing ? 'tag-badge' : ''}">
                  ${missing ? '?' : r.value < 0 ? `(${fmtMoney(Math.abs(r.value), c)})` : fmtMoney(r.value, c)}
                </span>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div class="text-xs muted" style="font-weight:700;">${esc(step.question)}</div>
          ${step.options.map((opt, idx) => {
            const selected = s.input.selectedIndex === idx;
            let cls = selected ? 'selected' : '';
            if (s.checked) {
              if (opt.correct) cls = 'correct';
              else if (selected) cls = 'wrong';
            }
            return `<button data-stmt="${idx}" ${s.checked ? 'disabled' : ''} class="stmt-btn option-tile ${cls} tabular" style="font-weight:700; font-size:13.5px;">${esc(opt.label)}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }
  return '';
}

function renderSession() {
  const s = ui.session;
  const step = s.steps[s.index];
  const pct = Math.round(((s.index + (s.checked ? 1 : 0)) / s.steps.length) * 100);
  const canCheck = canCheckCurrentStep();
  const mascot = getMascotInfo(state.profile.gender);

  return `
    <div class="app-shell">
      <header class="top-bar">
        <button id="btn-exit-session" aria-label="Salir" style="background:none; border:none; padding:6px; cursor:pointer; color:var(--text-muted);">${ICONS.x}</button>
        <div style="flex:1; min-width:0;">
          <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
            <strong style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(s.title)}</strong>
            <span class="muted tabular">${s.index + 1}/${s.steps.length}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        ${s.mode === 'lesson' ? `<span class="stat-pill tabular" style="color:var(--error)">${ICONS.heart} ${state.progress.hearts}</span>` : ''}
      </header>

      <main class="main-scroll" style="padding-bottom: calc(185px + var(--safe-bottom));">
        ${renderStepBody(step)}
      </main>

      <footer class="session-footer ${s.checked ? (s.isCorrect ? 'ok' : 'bad') : ''}">
        ${s.checked ? `
          <div class="feedback-banner ${s.isCorrect ? 'ok' : 'bad'}" style="align-items:center;">
            ${renderMascotSVG(state.profile.gender, state.profile.accentColor, s.isCorrect ? 'happy' : 'encourage', 46)}
            <div>
              <strong style="color:${s.isCorrect ? 'var(--success)' : 'var(--error)'};">
                ${s.isCorrect ? `¡Excelente! — ${esc(mascot.name)}` : `Casi, sigamos — ${esc(mascot.name)}`}
              </strong>
              <p class="text-xs" style="margin-top:2px;">${esc(step.explanation)}</p>
            </div>
          </div>
        ` : ''}

        ${!s.checked
          ? `<button id="btn-check-step" ${canCheck ? '' : 'disabled'} class="btn btn-primary btn-full">${step.type === 'concept' ? 'Entendido, continuar' : 'Comprobar'}</button>`
          : `<button id="btn-next-step" class="btn ${s.isCorrect ? 'btn-success' : 'btn-primary'} btn-full">${s.index + 1 < s.steps.length ? 'Siguiente' : 'Ver resultados'}</button>`}
      </footer>
    </div>
  `;
}

function renderSessionSummary() {
  const sum = ui.session?.summary;
  if (!sum) return '';

  if (sum.kind === 'placement') {
    const levelTitle = sum.level === 'avanzado' ? 'Nivel Avanzado' : sum.level === 'intermedio' ? 'Nivel Intermedio' : 'Nivel Inicial';
    return `
      <div class="app-shell">
        <div class="main-scroll" style="justify-content:center; padding-top:calc(20px + var(--safe-top));">
          <div class="card pop-in" style="display:flex; flex-direction:column; gap:16px;">
            <div style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:8px;">
              <span class="mascot-float">${renderMascotSVG(state.profile.gender, state.profile.accentColor, 'celebrate', 92)}</span>
              <div class="section-label">Diagnóstico Completado</div>
              <h1>${levelTitle}</h1>
              <p class="text-sm muted">${esc(sum.unlockedMsg)}</p>
            </div>

            <div class="grid-2">
              <div class="eq-box"><div class="tabular" style="font-size:20px; font-weight:800;">${sum.score}/${sum.total}</div><div class="text-xs muted">Aciertos</div></div>
              <div class="eq-box"><div class="tabular" style="font-size:20px; font-weight:800; color:var(--primary);">+${sum.bonusXp} XP</div><div class="text-xs muted">Bono</div></div>
            </div>

            <div style="display:flex; flex-direction:column; gap:6px;">
              ${sum.topicResults.map((tr) => `
                <div style="padding:10px 12px; border-radius:10px; background:var(--surface-alt); display:flex; justify-content:space-between; font-size:12.5px;">
                  <span>${esc(tr.topic)}</span>
                  <strong style="color:${tr.ok ? 'var(--success)' : 'var(--warning)'};">${tr.ok ? 'Dominado ✓' : 'Reforzar'}</strong>
                </div>
              `).join('')}
            </div>

            <button id="btn-go-home" class="btn btn-primary btn-full">Ir a mi Ruta</button>
          </div>
        </div>
      </div>
    `;
  }

  const acc = sum.total > 0 ? Math.round((sum.correct / sum.total) * 100) : 100;
  const allLessons = getAllLessonsFlat();
  const totalDone = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const overallPct = allLessons.length > 0 ? Math.round((totalDone / allLessons.length) * 100) : 0;
  const accent = state.profile.accentColor || '#0f766e';
  const mascot = getMascotInfo(state.profile.gender);
  const firstName = state.profile.name ? state.profile.name.split(' ')[0] : 'Estudiante';
  const isLevelWin = Boolean(sum.completedUnitId);

  const confettiColors = ['#f59e0b', '#22c55e', '#3b82f6', '#ec4899', '#a855f7', accent];
  const confettiPieces = Array.from({ length: isLevelWin ? 20 : 12 }, (_, i) => {
    const left = (i * 19 + 7) % 94 + 3;
    const dur = (2.4 + (i % 5) * 0.45).toFixed(2);
    const delay = ((i % 6) * 0.25).toFixed(2);
    const color = confettiColors[i % confettiColors.length];
    return `<span class="confetti-piece" style="left:${left}%; background:${color}; --dur:${dur}s; --delay:${delay}s;"></span>`;
  }).join('');

  const levelPct = sum.unitTotal ? Math.round((sum.unitDone / sum.unitTotal) * 100) : overallPct;
  const cheerMessage = isLevelWin
    ? sum.nextUnitNumber
      ? `¡Increíble, ${esc(firstName)}! Ganaste todo el Nivel ${sum.completedUnitNumber}. ¡Calcu y yo ya te abrimos el Nivel ${sum.nextUnitNumber} para seguir avanzando!`
      : `¡Felicidades, ${esc(firstName)}! Conquistaste toda la Ruta de Contaduría Privada bajo NIIF para PYMES. ¡Eres imparable!`
    : sum.kind === 'practice'
      ? `¡Excelente entrenamiento, ${esc(firstName)}! Cada ejercicio te vuelve más rápido y seguro en contabilidad.`
      : `¡Muy bien, ${esc(firstName)}! Ya llevas ${sum.unitDone} de ${sum.unitTotal} lecciones del Nivel ${sum.unitNumber}. ¡Sigue así!`;

  return `
    <div class="app-shell celebrate-shell">
      <div class="confetti-layer" aria-hidden="true">${confettiPieces}</div>
      <div class="main-scroll" style="justify-content:center; padding-top:calc(20px + var(--safe-top)); padding-bottom:32px;">
        <div class="celebrate-stage pop-in">
          <div class="celebrate-duo-wrap">
            <div class="celebrate-sunburst" aria-hidden="true"></div>
            <span class="celebrate-jump-alt">${renderCalcBuddySVG(78, 'celebrate')}</span>
            <span class="celebrate-jump">${renderMascotActivitySVG(state.profile.gender, accent, 'celebrating', 112)}</span>
            ${isLevelWin ? `<span class="celebrate-jump-alt">${renderCoinBuddySVG(66)}</span>` : ''}
          </div>

          <span class="celebrate-badge">
            ${isLevelWin ? `🏆 ¡Nivel ${sum.completedUnitNumber} Ganado!` : sum.kind === 'practice' ? '⚡ ¡Práctica Superada!' : `⭐ ¡Lección Completada!`}
          </span>

          <div>
            <h1 style="font-size:21px;">${isLevelWin ? esc(sum.unitTitle || sum.title) : esc(sum.title)}</h1>
            <p class="text-sm muted" style="margin-top:6px; max-width:320px;">
              <strong>${esc(mascot.name)}:</strong> "${cheerMessage}"
            </p>
          </div>

          <div class="grid-2" style="width:100%;">
            <div class="eq-box">
              <div class="tabular" style="font-size:21px; font-weight:900; color:var(--primary);">+${sum.xpEarned} XP</div>
              <div class="text-xs muted">Experiencia ganada</div>
            </div>
            <div class="eq-box">
              <div class="tabular" style="font-size:21px; font-weight:900; color:var(--success);">${acc}%</div>
              <div class="text-xs muted">Precisión (${sum.correct}/${sum.total})</div>
            </div>
          </div>

          <div class="celebrate-progress-box">
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:800;">
              <span>${sum.kind === 'lesson' ? `Avance del Nivel ${sum.unitNumber}` : 'Avance Total de tu Ruta'}</span>
              <span class="tabular" style="color:var(--primary);">${sum.kind === 'lesson' ? `${sum.unitDone}/${sum.unitTotal} (${levelPct}%)` : `${overallPct}%`}</span>
            </div>
            <div class="progress-track" style="height:12px;">
              <div class="celebrate-bar-fill" style="width:${sum.kind === 'lesson' ? levelPct : overallPct}%;"></div>
            </div>
            <div class="text-xs muted" style="display:flex; justify-content:space-between;">
              <span>Progreso global NIIF PYMES</span>
              <strong class="tabular">${totalDone}/${allLessons.length} lecciones (${overallPct}%)</strong>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px; width:100%;">
            ${isLevelWin && sum.nextUnitId ? `
              <button data-open-unit="${sum.nextUnitId}" data-unit-accessible="1" class="open-unit-btn btn btn-primary btn-full">
                ${ICONS.play}
                <span>Continuar al Nivel ${sum.nextUnitNumber} →</span>
              </button>
            ` : ''}

            ${isLevelWin ? `
              <button data-open-infographic="${sum.completedUnitId}" class="open-infographic-btn btn btn-success btn-full">
                ${ICONS.infographic}
                <span>Ver Infografía · Nivel ${sum.completedUnitNumber}</span>
              </button>
            ` : ''}

            ${!isLevelWin && sum.kind === 'lesson' && sum.nextLessonId ? `
              <button data-start-lesson="${sum.nextLessonId}" class="start-lesson-btn btn btn-primary btn-full">
                ${ICONS.play}
                <span>Siguiente: ${esc(sum.nextLessonTitle)}</span>
              </button>
            ` : ''}

            ${sum.kind === 'lesson' && sum.unitId && !isLevelWin ? `
              <button data-open-unit="${sum.unitId}" data-unit-accessible="1" class="open-unit-btn btn btn-secondary btn-full">
                Ver Nivel ${sum.unitNumber}
              </button>
            ` : ''}

            ${sum.kind === 'practice' ? `<button id="btn-more-practice" class="btn btn-primary btn-full">Otra ronda de 3 ejercicios</button>` : ''}

            <button id="btn-go-home" class="btn btn-secondary btn-full">Volver al Mapa de Ruta</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderHome() {
  const body =
    ui.tab === 'ruta'
      ? renderRutaTab()
      : ui.tab === 'practica'
        ? renderPracticaTab()
        : ui.tab === 'comics'
          ? renderComicsTab()
          : ui.tab === 'glosario'
            ? renderGlosarioTab()
            : renderPerfilTab();

  return `
    <div class="app-shell">
      ${renderTopBar()}
      <main class="main-scroll">${body}</main>
      ${renderBottomNav()}
    </div>
  `;
}

// ==================== RENDER & EVENTS ====================

function captureOnboardingDraft() {
  const nameEl = document.getElementById('ob-name');
  if (!nameEl) return;
  const code = document.getElementById('ob-country')?.value || ui.draft.countryCode;
  const co = COUNTRIES.find((x) => x.code === code) || COUNTRIES[0];
  ui.draft = {
    ...ui.draft,
    name: nameEl.value,
    birthDate: document.getElementById('ob-birth')?.value || '',
    countryCode: co.code,
    countryName: co.name,
    currency: document.getElementById('ob-currency')?.value || '$',
    vatName: document.getElementById('ob-vat-name')?.value || 'IVA',
    vatRate: Number(document.getElementById('ob-vat-rate')?.value ?? ui.draft.vatRate),
    incomeTaxName: document.getElementById('ob-inc-name')?.value || 'Impuesto de Renta',
    incomeTaxRate: Number(document.getElementById('ob-inc-rate')?.value ?? ui.draft.incomeTaxRate)
  };
}

function render() {
  applyThemeAndColor();
  const root = document.getElementById('app');
  if (ui.screen === 'onboarding') root.innerHTML = renderOnboarding();
  else if (ui.screen === 'placement-intro') root.innerHTML = renderPlacementIntro();
  else if (ui.screen === 'unit-detail') root.innerHTML = renderUnitDetailView();
  else if (ui.screen === 'session') root.innerHTML = renderSession();
  else if (ui.screen === 'session-summary') root.innerHTML = renderSessionSummary();
  else if (ui.screen === 'comic-reader') root.innerHTML = renderComicReader();
  else if (ui.screen === 'infographic') root.innerHTML = renderInfographicView();
  else root.innerHTML = renderHome();
  bindEvents();
}

function bindEvents() {
  // Gender selector cards (works in both onboarding 'ob' and profile 'st')
  document.querySelectorAll('.gender-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prefix = btn.dataset.genderPrefix;
      const val = btn.dataset.genderVal;
      triggerFeedback('tap', state.settings);
      if (prefix === 'ob') {
        captureOnboardingDraft();
        ui.draft.gender = val;
        render();
      } else {
        state.profile.gender = val;
        saveState(state);
        render();
      }
    });
  });

  // Academic study track selector cards (Colegial / Universitario / Profesional)
  document.querySelectorAll('.track-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prefix = btn.dataset.trackPrefix;
      const val = btn.dataset.trackVal;
      triggerFeedback('tap', state.settings);
      if (prefix === 'ob') {
        captureOnboardingDraft();
        ui.draft.studyTrack = val;
        render();
      } else {
        state.profile.studyTrack = val;
        ui.activeUnitId = null;
        ui.pathNotice = '';
        ui.profileSavedNotice = true;
        saveState(state);
        render();
      }
    });
  });

  // Shortcut from Ruta track badge -> Perfil tab to switch track anytime
  document.getElementById('btn-switch-track-shortcut')?.addEventListener('click', () => {
    ui.tab = 'perfil';
    ui.profileSavedNotice = false;
    triggerFeedback('tap', state.settings);
    render();
    window.scrollTo({ top: 0 });
  });

  // Color swatches (works in both onboarding 'ob' and profile 'st')
  document.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prefix = btn.dataset.colorPrefix;
      const hex = btn.dataset.colorHex;
      triggerFeedback('tap', state.settings);
      if (prefix === 'ob') {
        captureOnboardingDraft();
        ui.draft.accentColor = hex;
        render();
      } else {
        state.profile.accentColor = hex;
        saveState(state);
        render();
      }
    });
  });

  // Custom color inputs
  document.getElementById('ob-custom-color')?.addEventListener('input', (e) => {
    captureOnboardingDraft();
    ui.draft.accentColor = e.target.value;
    applyThemeAndColor();
  });
  document.getElementById('ob-custom-color')?.addEventListener('change', (e) => {
    captureOnboardingDraft();
    ui.draft.accentColor = e.target.value;
    render();
  });
  document.getElementById('st-custom-color')?.addEventListener('input', (e) => {
    state.profile.accentColor = e.target.value;
    applyThemeAndColor();
  });
  document.getElementById('st-custom-color')?.addEventListener('change', (e) => {
    state.profile.accentColor = e.target.value;
    saveState(state);
    render();
  });

  // Onboarding submit
  const obForm = document.getElementById('onboarding-form');
  if (obForm) {
    document.getElementById('ob-country')?.addEventListener('change', (e) => {
      const co = COUNTRIES.find((x) => x.code === e.target.value);
      if (!co) return;
      document.getElementById('ob-vat-name').value = co.vatName;
      document.getElementById('ob-vat-rate').value = co.vatRate;
      document.getElementById('ob-inc-name').value = co.incomeTaxName;
      document.getElementById('ob-inc-rate').value = co.incomeTaxRate;
    });
    obForm.addEventListener('submit', (e) => {
      e.preventDefault();
      captureOnboardingDraft();
      const co = COUNTRIES.find((x) => x.code === ui.draft.countryCode) || COUNTRIES[0];
      state.profile = {
        ...ui.draft,
        name: ui.draft.name.trim(),
        countryName: co.name,
        vatName: (ui.draft.vatName || 'IVA').trim(),
        vatRate: Math.max(0, Number(ui.draft.vatRate) || 0),
        incomeTaxName: (ui.draft.incomeTaxName || 'Impuesto de Renta').trim(),
        incomeTaxRate: Math.max(0, Number(ui.draft.incomeTaxRate) || 0),
        accentColor: ui.draft.accentColor || '#0f766e',
        gender: ui.draft.gender || 'male'
      };
      state.onboarded = true;
      saveState(state);
      ui.screen = 'placement-intro';
      render();
    });
  }

  document.getElementById('btn-start-placement')?.addEventListener('click', startPlacementTest);
  document.getElementById('btn-skip-placement')?.addEventListener('click', skipPlacementToBeginner);

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.tab = btn.dataset.tab;
      ui.profileSavedNotice = false;
      triggerFeedback('tap', state.settings);
      render();
      window.scrollTo({ top: 0 });
    });
  });

  document.querySelectorAll('.start-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) startLesson(btn.dataset.startLesson);
    });
  });

  document.getElementById('btn-start-practice')?.addEventListener('click', startPracticeSession);
  document.getElementById('btn-retake-placement')?.addEventListener('click', startPlacementTest);

  const gSearch = document.getElementById('glossary-search');
  if (gSearch) {
    gSearch.addEventListener('input', (e) => {
      ui.glossarySearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const el = document.getElementById('glossary-search');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    });
  }

  document.querySelectorAll('.gcat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.glossaryFilter = btn.dataset.gcat;
      render();
    });
  });

  // Profile tab form
  const profForm = document.getElementById('profile-form');
  if (profForm) {
    document.getElementById('st-country')?.addEventListener('change', (e) => {
      const co = COUNTRIES.find((x) => x.code === e.target.value);
      if (!co) return;
      document.getElementById('st-vat-name').value = co.vatName;
      document.getElementById('st-vat-rate').value = co.vatRate;
      document.getElementById('st-inc-name').value = co.incomeTaxName;
      document.getElementById('st-inc-rate').value = co.incomeTaxRate;
    });
    profForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('st-country').value;
      const co = COUNTRIES.find((x) => x.code === code) || COUNTRIES[0];
      state.profile = {
        ...state.profile,
        name: document.getElementById('st-name').value.trim() || state.profile.name,
        birthDate: document.getElementById('st-birth').value || state.profile.birthDate,
        countryCode: co.code,
        countryName: co.name,
        currency: document.getElementById('st-currency').value,
        vatName: document.getElementById('st-vat-name').value.trim() || 'IVA',
        vatRate: Math.max(0, Number(document.getElementById('st-vat-rate').value) || 0),
        incomeTaxName: document.getElementById('st-inc-name').value.trim() || 'Impuesto de Renta',
        incomeTaxRate: Math.max(0, Number(document.getElementById('st-inc-rate').value) || 0)
      };
      state.settings = {
        sound: document.getElementById('st-sound').checked,
        haptics: document.getElementById('st-haptics').checked,
        theme: document.getElementById('st-theme').value
      };
      saveState(state);
      ui.profileSavedNotice = true;
      triggerFeedback('correct', state.settings);
      render();
    });
  }

  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    resetStorage();
    state = defaultState();
    ui = {
      screen: 'onboarding',
      tab: 'ruta',
      glossaryFilter: 'Todos',
      glossarySearch: '',
      session: null,
      draft: { ...state.profile },
      profileSavedNotice: false
    };
    render();
  });

  // Session events
  document.getElementById('btn-exit-session')?.addEventListener('click', () => {
    ui.session = null;
    ui.screen = state.placementDone ? (ui.activeUnitId ? 'unit-detail' : 'home') : 'placement-intro';
    render();
  });

  document.getElementById('btn-check-step')?.addEventListener('click', handleCheckStep);
  document.getElementById('btn-next-step')?.addEventListener('click', advanceSessionStep);

  document.querySelectorAll('.v-ctrl').forEach((b) => b.addEventListener('click', () => {
    if (!ui.session) return;
    ui.session.input[b.dataset.vkey] = b.dataset.vval;
    triggerFeedback('tap', state.settings);
    render();
  }));

  document.querySelectorAll('.mcq-btn').forEach((b) => b.addEventListener('click', () => {
    ui.session.input.selectedIndex = Number(b.dataset.mcq);
    triggerFeedback('tap', state.settings);
    render();
  }));

  document.querySelectorAll('.stmt-btn').forEach((b) => b.addEventListener('click', () => {
    ui.session.input.selectedIndex = Number(b.dataset.stmt);
    triggerFeedback('tap', state.settings);
    render();
  }));

  document.querySelectorAll('.eq-btn').forEach((b) => b.addEventListener('click', () => {
    ui.session.input.selectedValue = Number(b.dataset.eq);
    triggerFeedback('tap', state.settings);
    render();
  }));

  document.querySelectorAll('.tacc-btn').forEach((b) => b.addEventListener('click', () => {
    ui.session.input.selectedValue = b.dataset.tacc;
    triggerFeedback('tap', state.settings);
    render();
  }));

  document.querySelectorAll('.classify-btn').forEach((b) => b.addEventListener('click', () => {
    ui.session.input.assignments[Number(b.dataset.cidx)] = b.dataset.ccat;
    triggerFeedback('tap', state.settings);
    render();
  }));

  // Journal Entry Builder
  const updateJournalLive = () => {
    if (!ui.session?.input?.rows) return;
    const { c } = getTaxCtx(state.profile);
    const rows = ui.session.input.rows;
    const td = r2(rows.filter((r) => r.side === 'debe').reduce((a, r) => a + (Number(r.amount) || 0), 0));
    const th = r2(rows.filter((r) => r.side === 'haber').reduce((a, r) => a + (Number(r.amount) || 0), 0));
    const balanced = td > 0 && Math.abs(td - th) <= 0.01;
    const tdEl = document.getElementById('j-total-debe');
    const thEl = document.getElementById('j-total-haber');
    const badge = document.getElementById('j-balance-badge');
    const checkBtn = document.getElementById('btn-check-step');
    if (tdEl) tdEl.textContent = fmtMoney(td, c);
    if (thEl) thEl.textContent = fmtMoney(th, c);
    if (badge) {
      badge.textContent = balanced ? 'Cuadrado ✓' : 'Debe ≠ Haber';
      badge.className = `tag-badge ${balanced ? 'success' : 'neutral'}`;
    }
    if (checkBtn) checkBtn.disabled = !canCheckCurrentStep();
  };

  const setActiveRow = (idx) => {
    if (!ui.session) return;
    ui.session.input.activeRow = idx;
    document.querySelectorAll('.jrow').forEach((box, i) => box.classList.toggle('active', i === idx));
    const lbl = document.getElementById('j-chip-row-label');
    if (lbl) lbl.textContent = `Toca monto (fila ${idx + 1}):`;
  };

  document.querySelectorAll('.jrow').forEach((box) => box.addEventListener('click', () => setActiveRow(Number(box.dataset.jrow))));
  document.querySelectorAll('.jacc-select').forEach((sel) => sel.addEventListener('change', (e) => {
    const idx = Number(sel.dataset.jacc);
    ui.session.input.activeRow = idx;
    ui.session.input.rows[idx].account = e.target.value;
    render();
  }));
  document.querySelectorAll('.jside-btn').forEach((btn) => btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.jside);
    ui.session.input.activeRow = idx;
    ui.session.input.rows[idx].side = btn.dataset.val;
    triggerFeedback('tap', state.settings);
    render();
  }));
  document.querySelectorAll('.jamt-input').forEach((inp) => {
    inp.addEventListener('focus', () => setActiveRow(Number(inp.dataset.jamt)));
    inp.addEventListener('input', (e) => {
      ui.session.input.rows[Number(inp.dataset.jamt)].amount = e.target.value;
      updateJournalLive();
    });
    inp.addEventListener('change', () => render());
  });
  document.querySelectorAll('.chip-btn').forEach((btn) => btn.addEventListener('click', () => {
    const rowIdx = ui.session.input.activeRow || 0;
    ui.session.input.rows[rowIdx].amount = btn.dataset.chip;
    if (rowIdx + 1 < ui.session.input.rows.length) ui.session.input.activeRow = rowIdx + 1;
    triggerFeedback('tap', state.settings);
    render();
  }));
  document.getElementById('btn-add-jrow')?.addEventListener('click', () => {
    ui.session.input.rows.push({ account: '', side: 'haber', amount: '' });
    ui.session.input.activeRow = ui.session.input.rows.length - 1;
    render();
  });

  // Summary buttons
  document.getElementById('btn-go-home')?.addEventListener('click', () => {
    ui.session = null;
    ui.activeUnitId = null;
    ui.screen = 'home';
    ui.tab = 'ruta';
    render();
  });
  document.getElementById('btn-more-practice')?.addEventListener('click', startPracticeSession);

  // Comics navigation & XP reward
  document.querySelectorAll('.open-comic-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.activeComicId = btn.dataset.openComic;
      ui.screen = 'comic-reader';
      triggerFeedback('tap', state.settings);
      render();
      window.scrollTo({ top: 0 });
    });
  });

  const closeComic = () => {
    ui.activeComicId = null;
    ui.screen = 'home';
    ui.tab = 'comics';
    render();
    window.scrollTo({ top: 0 });
  };
  document.getElementById('btn-close-comic')?.addEventListener('click', closeComic);
  document.getElementById('btn-close-comic-bottom')?.addEventListener('click', closeComic);

  document.getElementById('btn-mark-comic-read')?.addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.comicId;
    const xp = Number(e.currentTarget.dataset.comicXp) || 15;
    if (!Array.isArray(state.progress.readComics)) state.progress.readComics = [];
    if (!state.progress.readComics.includes(id)) {
      state.progress.readComics.push(id);
      state.progress.xp += xp;
      saveState(state);
      triggerFeedback('complete', state.settings);
    }
    closeComic();
  });

  // Journey Path: Open / Unlock a Level
  document.querySelectorAll('.open-unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const unitId = btn.dataset.openUnit;
      const accessible = btn.dataset.unitAccessible === '1';
      if (!accessible) {
        const units = buildCurriculum(state.profile);
        const target = units.find((u) => u.id === unitId);
        const prevNum = target ? Math.max(1, target.number - 1) : 1;
        const mascot = getMascotInfo(state.profile.gender);
        ui.pathNotice = `${mascot.name}: Completa primero el Nivel ${prevNum} para desbloquear el Nivel ${target ? target.number : prevNum + 1}.`;
        triggerFeedback('tap', state.settings);
        render();
        return;
      }
      const firstUnlock = !isUnitEntered(unitId);
      ensureUnitUnlocked(unitId);
      ui.pathNotice = '';
      ui.session = null;
      ui.activeUnitId = unitId;
      ui.screen = 'unit-detail';
      triggerFeedback(firstUnlock ? 'complete' : 'tap', state.settings);
      render();
      window.scrollTo({ top: 0 });
    });
  });

  document.getElementById('btn-dismiss-path-notice')?.addEventListener('click', () => {
    ui.pathNotice = '';
    render();
  });

  document.getElementById('btn-close-unit-detail')?.addEventListener('click', () => {
    ui.activeUnitId = null;
    ui.screen = 'home';
    ui.tab = 'ruta';
    triggerFeedback('tap', state.settings);
    render();
    window.scrollTo({ top: 0 });
  });

  // Unit Infographics navigation
  document.querySelectorAll('.open-infographic-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.session = null;
      ui.activeInfographicUnitId = btn.dataset.openInfographic;
      ui.screen = 'infographic';
      triggerFeedback('tap', state.settings);
      render();
      window.scrollTo({ top: 0 });
    });
  });

  const closeInfographic = () => {
    ui.activeInfographicUnitId = null;
    if (ui.activeUnitId) {
      ui.screen = 'unit-detail';
    } else {
      ui.screen = 'home';
      ui.tab = 'ruta';
    }
    render();
    window.scrollTo({ top: 0 });
  };
  document.getElementById('btn-close-infographic')?.addEventListener('click', closeInfographic);
  document.getElementById('btn-close-infographic-bottom')?.addEventListener('click', closeInfographic);
  document.getElementById('btn-print-infographic')?.addEventListener('click', () => window.print());
}

// Handle Android hardware back button cleanly
initNativeShell(() => {
  if (ui.screen === 'comic-reader') {
    ui.activeComicId = null;
    ui.screen = 'home';
    ui.tab = 'comics';
    render();
    return true;
  }
  if (ui.screen === 'infographic') {
    ui.activeInfographicUnitId = null;
    if (ui.activeUnitId) {
      ui.screen = 'unit-detail';
    } else {
      ui.screen = 'home';
      ui.tab = 'ruta';
    }
    render();
    return true;
  }
  if (ui.screen === 'unit-detail') {
    ui.activeUnitId = null;
    ui.screen = 'home';
    ui.tab = 'ruta';
    render();
    return true;
  }
  if (ui.screen === 'session' || ui.screen === 'session-summary') {
    ui.session = null;
    ui.screen = state.placementDone ? (ui.activeUnitId ? 'unit-detail' : 'home') : 'placement-intro';
    render();
    return true;
  }
  if (ui.screen === 'home' && ui.tab !== 'ruta') {
    ui.tab = 'ruta';
    render();
    return true;
  }
  return false;
}, getActiveAccentColor());

render();
