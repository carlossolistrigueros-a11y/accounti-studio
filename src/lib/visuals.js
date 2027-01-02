import { esc, fmtMoney } from './storage.js';

/**
 * Interactive SVG Visual Guides for Level 1 (designed for beginners & high school students).
 * Each visual guide maintains lightweight UI state in `stepInput` (e.g. activeCard, scenario, view).
 */
export function renderVisualGuide(visualId, stepInput, currency = '$') {
  if (visualId === 'business-map') {
    const active = stepInput.activeCard || 'activo';
    const cards = {
      activo: {
        title: 'ACTIVO = Lo que el negocio TIENE',
        color: '#0f766e',
        bg: 'rgba(15, 118, 110, 0.12)',
        desc: 'Son todas las cosas con valor que controlas para hacer funcionar tu negocio.',
        examples: ['Dinero en caja o en el banco', 'La licuadora, mesa o computadora', 'Los productos listos para vender']
      },
      pasivo: {
        title: 'PASIVO = Lo que el negocio DEBE',
        color: '#d97706',
        bg: 'rgba(217, 119, 6, 0.13)',
        desc: 'Es el dinero o las facturas que todavía tienes que pagarle a otras personas o bancos.',
        examples: ['Préstamo que te hizo un banco o familiar', 'Factura de mercadería comprada al fiado', 'Impuestos pendientes de entregar']
      },
      patrimonio: {
        title: 'PATRIMONIO = Lo que es 100% TUYO',
        color: '#2563eb',
        bg: 'rgba(37, 99, 235, 0.12)',
        desc: 'Es el dinero propio que pusiste al empezar más las ganancias que se quedan en el negocio.',
        examples: ['Tus ahorros iniciales (Capital)', 'Las ganancias acumuladas del año', 'Si pagaras todas tus deudas, esto te queda']
      }
    };
    const info = cards[active] || cards.activo;

    return `
      <div class="visual-box">
        <div class="text-xs muted" style="font-weight:700; text-align:center; margin-bottom:8px;">
          Ejemplo: Sofía abre una Cafetería Escolar · Toca cada bloque para explorar
        </div>

        <svg viewBox="0 0 340 176" width="100%" style="display:block; max-height:196px;" role="img" aria-label="Mapa visual de Activo, Pasivo y Patrimonio">
          <!-- Shop roof with generous padding around title -->
          <path d="M16 54 L170 6 L324 54 Z" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" stroke-linejoin="round"/>
          <text x="170" y="43" text-anchor="middle" font-size="10.5" font-weight="800" letter-spacing="0.03em" fill="var(--primary)">CAFETERÍA DE SOFÍA</text>

          <!-- ACTIVO box -->
          <rect x="20" y="64" width="136" height="96" rx="12" fill="${active === 'activo' ? 'rgba(15,118,110,0.18)' : 'var(--bg)'}" stroke="${active === 'activo' ? '#0f766e' : 'var(--border)'}" stroke-width="${active === 'activo' ? '2.5' : '1.5'}"/>
          <text x="88" y="85" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">ACTIVO</text>
          <text x="88" y="100" text-anchor="middle" font-size="10" fill="var(--text-muted)">Lo que TIENE</text>
          <rect x="32" y="110" width="112" height="18" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>
          <text x="88" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Efectivo + Licuadora</text>
          <rect x="32" y="133" width="112" height="18" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>
          <text x="88" y="145" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Total: ${fmtMoney(800, currency)}</text>

          <!-- Equals sign -->
          <text x="170" y="118" text-anchor="middle" font-size="18" font-weight="900" fill="var(--text-muted)">=</text>

          <!-- PASIVO box -->
          <rect x="184" y="64" width="136" height="44" rx="11" fill="${active === 'pasivo' ? 'rgba(217,119,6,0.18)' : 'var(--bg)'}" stroke="${active === 'pasivo' ? '#d97706' : 'var(--border)'}" stroke-width="${active === 'pasivo' ? '2.5' : '1.5'}"/>
          <text x="252" y="83" text-anchor="middle" font-size="10.8" font-weight="800" fill="#d97706">PASIVO · ${fmtMoney(300, currency)}</text>
          <text x="252" y="98" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Préstamo (Lo que DEBE)</text>

          <!-- PATRIMONIO box -->
          <rect x="184" y="116" width="136" height="44" rx="11" fill="${active === 'patrimonio' ? 'rgba(37,99,235,0.18)' : 'var(--bg)'}" stroke="${active === 'patrimonio' ? '#2563eb' : 'var(--border)'}" stroke-width="${active === 'patrimonio' ? '2.5' : '1.5'}"/>
          <text x="252" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">PATRIMONIO · ${fmtMoney(500, currency)}</text>
          <text x="252" y="150" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Ahorros (Lo TUYO)</text>
        </svg>

        <div class="visual-tabs">
          <button type="button" data-vkey="activeCard" data-vval="activo" class="v-ctrl chip ${active === 'activo' ? 'active' : ''}">Activo</button>
          <button type="button" data-vkey="activeCard" data-vval="pasivo" class="v-ctrl chip ${active === 'pasivo' ? 'active' : ''}">Pasivo</button>
          <button type="button" data-vkey="activeCard" data-vval="patrimonio" class="v-ctrl chip ${active === 'patrimonio' ? 'active' : ''}">Patrimonio</button>
        </div>

        <div class="visual-detail" style="border-left:4px solid ${info.color}; background:${info.bg};">
          <strong style="color:${info.color}; font-size:13.5px;">${esc(info.title)}</strong>
          <p class="text-xs" style="margin-top:4px;">${esc(info.desc)}</p>
          <div style="margin-top:6px; display:flex; flex-direction:column; gap:3px;">
            ${info.examples.map((ex) => `<span class="text-xs">✓ ${esc(ex)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (visualId === 'profit-flow') {
    const scenario = stepInput.scenario || 'normal';
    const scenarios = {
      lento: { label: 'Día lento', rev: 120, exp: 160, note: 'Como los Gastos fueron mayores que los Ingresos, hubo Pérdida.' },
      normal: { label: 'Día normal', rev: 300, exp: 180, note: 'Vendiste más de lo que gastaste: te queda una Ganancia (Utilidad).' },
      record: { label: '¡Día récord!', rev: 500, exp: 210, note: '¡Gran día! Entre mayor la diferencia positiva, más crece tu negocio.' }
    };
    const sc = scenarios[scenario] || scenarios.normal;
    const diff = sc.rev - sc.exp;
    const isProfit = diff >= 0;
    const maxVal = 500;
    const revW = Math.round((sc.rev / maxVal) * 210);
    const expW = Math.round((sc.exp / maxVal) * 210);

    return `
      <div class="visual-box">
        <div class="text-xs muted" style="font-weight:700; text-align:center; margin-bottom:8px;">
          Prueba diferentes días de venta y mira el resultado en vivo
        </div>

        <svg viewBox="0 0 340 132" width="100%" style="display:block; max-height:155px;" role="img" aria-label="Comparación visual de Ingresos menos Gastos">
          <!-- Ingresos bar -->
          <text x="14" y="24" font-size="11" font-weight="800" fill="#15803d">INGRESOS</text>
          <text x="14" y="37" font-size="9.5" fill="var(--text-muted)">(Por ventas)</text>
          <rect x="96" y="12" width="224" height="28" rx="8" fill="var(--bg)" stroke="var(--border)"/>
          <rect x="96" y="12" width="${revW}" height="28" rx="8" fill="#15803d"/>
          <text x="${Math.min(312, 104 + revW)}" y="30" font-size="11" font-weight="800" fill="var(--text)">${fmtMoney(sc.rev, currency)}</text>

          <!-- Gastos bar -->
          <text x="14" y="66" font-size="11" font-weight="800" fill="#dc2626">GASTOS</text>
          <text x="14" y="79" font-size="9.5" fill="var(--text-muted)">(Para operar)</text>
          <rect x="96" y="54" width="224" height="28" rx="8" fill="var(--bg)" stroke="var(--border)"/>
          <rect x="96" y="54" width="${expW}" height="28" rx="8" fill="#dc2626"/>
          <text x="${Math.min(312, 104 + expW)}" y="72" font-size="11" font-weight="800" fill="var(--text)">${fmtMoney(sc.exp, currency)}</text>

          <!-- Result pill -->
          <rect x="14" y="94" width="306" height="32" rx="10" fill="${isProfit ? 'rgba(21,128,61,0.14)' : 'rgba(220,38,38,0.14)'}" stroke="${isProfit ? '#15803d' : '#dc2626'}" stroke-width="1.5"/>
          <text x="167" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="${isProfit ? '#15803d' : '#dc2626'}">
            ${isProfit ? 'GANANCIA (Utilidad): +' + fmtMoney(diff, currency) : 'PÉRDIDA DEL DÍA: −' + fmtMoney(Math.abs(diff), currency)}
          </text>
        </svg>

        <div class="visual-tabs">
          ${Object.entries(scenarios).map(([k, v]) => `
            <button type="button" data-vkey="scenario" data-vval="${k}" class="v-ctrl chip ${scenario === k ? 'active' : ''}">${esc(v.label)}</button>
          `).join('')}
        </div>

        <div class="visual-detail" style="border-left:4px solid ${isProfit ? '#15803d' : '#dc2626'}; background:${isProfit ? 'var(--success-soft)' : 'var(--error-soft)'};">
          <div class="text-xs"><strong>Fórmula mágica:</strong> Ingresos (${fmtMoney(sc.rev, currency)}) − Gastos (${fmtMoney(sc.exp, currency)}) = <strong>${isProfit ? '+' : '−'}${fmtMoney(Math.abs(diff), currency)}</strong></div>
          <p class="text-xs muted" style="margin-top:4px;">${esc(sc.note)}</p>
        </div>
      </div>
    `;
  }

  if (visualId === 'balance-scale') {
    const step = Number(stepInput.scaleStep || 1);
    const states = {
      1: {
        btn: '1. Pones ahorros',
        activo: 500,
        pasivo: 0,
        patrimonio: 500,
        detail: `Pones ${fmtMoney(500, currency)} de tus ahorros en la caja. Sube Activo (+500) y sube Patrimonio (+500). ¡La balanza queda nivelada!`
      },
      2: {
        btn: '2. Pides préstamo',
        activo: 800,
        pasivo: 300,
        patrimonio: 500,
        detail: `Recibes ${fmtMoney(300, currency)} prestados. Ahora tienes ${fmtMoney(800, currency)} en Activos, financiados con ${fmtMoney(300, currency)} de Pasivo y ${fmtMoney(500, currency)} de Patrimonio.`
      },
      3: {
        btn: '3. Compras equipo',
        activo: 800,
        pasivo: 300,
        patrimonio: 500,
        detail: `Pagas ${fmtMoney(200, currency)} en efectivo por una batidora. Baja Efectivo (−200) y sube Equipo (+200): el total de Activos sigue en ${fmtMoney(800, currency)} y la balanza NO se inclina.`
      }
    };
    const st = states[step] || states[1];
    const pasPct = st.activo > 0 ? Math.round((st.pasivo / st.activo) * 100) : 0;
    const patPct = 100 - pasPct;

    return `
      <div class="visual-box">
        <div class="text-xs muted" style="font-weight:700; text-align:center; margin-bottom:6px;">
          Toca los 3 pasos y observa cómo la balanza NUNCA se desequilibra
        </div>

        <svg viewBox="0 0 340 148" width="100%" style="display:block; max-height:165px;" role="img" aria-label="Balanza interactiva de la Ecuación Contable">
          <!-- Fulcrum & base -->
          <polygon points="170,58 154,126 186,126" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-width="2"/>
          <rect x="128" y="126" width="84" height="10" rx="5" fill="var(--primary)"/>

          <!-- Horizontal beam (perfectly level!) -->
          <rect x="44" y="52" width="252" height="8" rx="4" fill="var(--primary)"/>
          <circle cx="170" cy="56" r="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="3"/>

          <!-- Left pan: ACTIVO -->
          <line x1="76" y1="60" x2="54" y2="82" stroke="var(--border-strong)" stroke-width="1.6"/>
          <line x1="76" y1="60" x2="98" y2="82" stroke="var(--border-strong)" stroke-width="1.6"/>
          <rect x="22" y="82" width="110" height="36" rx="10" fill="rgba(15,118,110,0.16)" stroke="#0f766e" stroke-width="2"/>
          <text x="77" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">ACTIVO</text>
          <text x="77" y="112" text-anchor="middle" font-size="12.5" font-weight="900" fill="var(--text)">${fmtMoney(st.activo, currency)}</text>

          <!-- Right pan: PASIVO + PATRIMONIO -->
          <line x1="264" y1="60" x2="242" y2="82" stroke="var(--border-strong)" stroke-width="1.6"/>
          <line x1="264" y1="60" x2="286" y2="82" stroke="var(--border-strong)" stroke-width="1.6"/>
          <rect x="202" y="82" width="122" height="36" rx="10" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2"/>
          <text x="263" y="97" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">PASIVO + PATRIMONIO</text>
          <text x="263" y="112" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--text)">${fmtMoney(st.pasivo, currency)} + ${fmtMoney(st.patrimonio, currency)}</text>

          <!-- Balanced badge -->
          <rect x="118" y="14" width="104" height="24" rx="12" fill="rgba(21,128,61,0.15)" stroke="#15803d" stroke-width="1.4"/>
          <text x="170" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">¡EN EQUILIBRIO ✓!</text>
        </svg>

        <!-- Proportional bar -->
        <div style="display:flex; height:10px; border-radius:999px; overflow:hidden; background:var(--bg); border:1px solid var(--border); margin:6px 0 8px;">
          ${pasPct > 0 ? `<div style="width:${pasPct}%; background:#d97706;" title="Pasivo"></div>` : ''}
          <div style="width:${patPct}%; background:#2563eb;" title="Patrimonio"></div>
        </div>

        <div class="visual-tabs">
          ${[1, 2, 3].map((n) => `
            <button type="button" data-vkey="scaleStep" data-vval="${n}" class="v-ctrl chip ${step === n ? 'active' : ''}">${esc(states[n].btn)}</button>
          `).join('')}
        </div>

        <div class="visual-detail" style="border-left:4px solid var(--primary); background:var(--primary-soft);">
          <p class="text-xs">${esc(st.detail)}</p>
        </div>
      </div>
    `;
  }

  if (visualId === 'timeline-12m') {
    const view = stepInput.timeView || 'activos';
    const data =
      view === 'pasivos'
        ? {
            shortTitle: 'PASIVO CORRIENTE (≤ 12 meses)',
            shortSub: 'Antes: "Pasivo a corto plazo"',
            shortItems: ['Facturas a proveedores (30 días)', 'Recibo de luz y agua por pagar', 'Impuestos del mes'],
            longTitle: 'PASIVO NO CORRIENTE (> 12 meses)',
            longSub: 'Antes: "Pasivo a largo plazo"',
            longItems: ['Préstamo bancario a 5 años', 'Hipoteca del local a 10 años']
          }
        : {
            shortTitle: 'ACTIVO CORRIENTE (≤ 12 meses)',
            shortSub: 'Antes: "Activo circulante"',
            shortItems: ['Efectivo en caja o banco', 'Productos para vender esta semana', 'Clientes que te pagan en 30 días'],
            longTitle: 'ACTIVO NO CORRIENTE (> 12 meses)',
            longSub: 'Incluye el antiguo "Activo fijo"',
            longItems: ['Computadora (dura 4 años)', 'Moto o vehículo de entregas', 'Mobiliario y maquinaria']
          };

    return `
      <div class="visual-box">
        <div class="text-xs muted" style="font-weight:700; text-align:center; margin-bottom:8px;">
          La regla del reloj NIIF (Sección 4): la frontera son los 12 meses
        </div>

        <svg viewBox="0 0 340 94" width="100%" style="display:block; max-height:110px;" role="img" aria-label="Línea de tiempo de 12 meses para Corriente y No Corriente">
          <!-- Left zone: <= 12 months -->
          <rect x="12" y="16" width="146" height="58" rx="12" fill="rgba(15,118,110,0.14)" stroke="#0f766e" stroke-width="2"/>
          <text x="85" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">CORRIENTE</text>
          <text x="85" y="53" text-anchor="middle" font-size="9.5" fill="var(--text)">De HOY hasta 12 meses</text>
          <text x="85" y="66" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Se mueve / paga rápido</text>

          <!-- Divider wall at 12 months -->
          <line x1="170" y1="6" x2="170" y2="86" stroke="var(--warning)" stroke-width="2.5" stroke-dasharray="4 3"/>
          <rect x="142" y="72" width="56" height="18" rx="9" fill="#d97706"/>
          <text x="170" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">12 MESES</text>

          <!-- Right zone: > 12 months -->
          <rect x="182" y="16" width="146" height="58" rx="12" fill="rgba(37,99,235,0.13)" stroke="#2563eb" stroke-width="2"/>
          <text x="255" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">NO CORRIENTE</text>
          <text x="255" y="53" text-anchor="middle" font-size="9.5" fill="var(--text)">Más de 12 meses</text>
          <text x="255" y="66" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Dura o vence en varios años</text>
        </svg>

        <div class="visual-tabs">
          <button type="button" data-vkey="timeView" data-vval="activos" class="v-ctrl chip ${view === 'activos' ? 'active' : ''}">Ver ejemplos de Activos</button>
          <button type="button" data-vkey="timeView" data-vval="pasivos" class="v-ctrl chip ${view === 'pasivos' ? 'active' : ''}">Ver ejemplos de Pasivos</button>
        </div>

        <div class="grid-2" style="margin-top:4px;">
          <div class="visual-detail" style="border-top:3px solid #0f766e; background:rgba(15,118,110,0.08);">
            <strong style="color:#0f766e; font-size:11.5px;">${esc(data.shortTitle)}</strong>
            <div class="text-xs muted" style="font-style:italic; margin-bottom:4px;">${esc(data.shortSub)}</div>
            ${data.shortItems.map((it) => `<div class="text-xs">• ${esc(it)}</div>`).join('')}
          </div>
          <div class="visual-detail" style="border-top:3px solid #2563eb; background:rgba(37,99,235,0.08);">
            <strong style="color:#2563eb; font-size:11.5px;">${esc(data.longTitle)}</strong>
            <div class="text-xs muted" style="font-style:italic; margin-bottom:4px;">${esc(data.longSub)}</div>
            ${data.longItems.map((it) => `<div class="text-xs">• ${esc(it)}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return '';
}
