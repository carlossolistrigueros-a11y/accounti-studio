import { esc, fmtMoney, r2 } from './storage.js';
import { getTaxCtx } from '../data/curriculum.js';

/**
 * Renders a rich, mobile-friendly visual summary Infographic for each of the 4 units.
 */
export function renderUnitInfographic(unitId, profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);
  const accent = profile.accentColor || '#0f766e';

  if (unitId === 'u1') {
    return {
      unitNumber: 1,
      title: 'Infografía · Unidad 1: Contabilidad desde Cero',
      subtitle: 'Resumen visual de los 5 elementos, Ecuación Contable y Sección 4 NIIF PYMES',
      html: `
        <div class="infographic-poster">
          <div class="info-banner" style="background:${accent}; color:var(--primary-fg);">
            <div style="font-size:11px; font-weight:800; letter-spacing:0.08em; opacity:0.9;">INFOGRAFÍA RESUMEN · UNIDAD 1</div>
            <h2 style="font-size:18px; margin-top:4px; color:inherit;">Los Cimientos de la Contabilidad</h2>
            <p style="font-size:12px; opacity:0.9; margin-top:2px;">NIIF para PYMES · Secciones 2 y 4</p>
          </div>

          <div class="info-block">
            <div class="info-block-title">1. Los 5 Grandes Elementos</div>
            <svg viewBox="0 0 340 124" width="100%" style="display:block;">
              <rect x="6" y="8" width="104" height="50" rx="10" fill="rgba(15,118,110,0.14)" stroke="#0f766e" stroke-width="1.6"/>
              <text x="58" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">ACTIVO</text>
              <text x="58" y="44" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Lo que TIENES</text>

              <rect x="118" y="8" width="104" height="50" rx="10" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.6"/>
              <text x="170" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">PASIVO</text>
              <text x="170" y="44" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Lo que DEBES</text>

              <rect x="230" y="8" width="104" height="50" rx="10" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="1.6"/>
              <text x="282" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">PATRIMONIO</text>
              <text x="282" y="44" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Lo 100% TUYO</text>

              <rect x="24" y="68" width="138" height="48" rx="10" fill="rgba(21,128,61,0.14)" stroke="#15803d" stroke-width="1.6"/>
              <text x="93" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">INGRESOS (+)</text>
              <text x="93" y="103" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Entra por ventas</text>

              <rect x="178" y="68" width="138" height="48" rx="10" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.6"/>
              <text x="247" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">GASTOS (−)</text>
              <text x="247" y="103" text-anchor="middle" font-size="8.8" fill="var(--text-muted)">Necesario para operar</text>
            </svg>
          </div>

          <div class="info-block">
            <div class="info-block-title">2. Las Dos Fórmulas de Oro</div>
            <div class="info-formula">
              <strong>Ecuación Contable:</strong> Activo = Pasivo + Patrimonio
            </div>
            <div class="info-formula" style="margin-top:6px;">
              <strong>Resultado del Periodo:</strong> Ingresos − Gastos = Ganancia (o Pérdida)
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title">3. El Reloj de los 12 Meses (NIIF Sección 4)</div>
            <div class="grid-2">
              <div class="visual-detail" style="background:rgba(15,118,110,0.1); border-top:3px solid #0f766e;">
                <strong style="color:#0f766e; font-size:12px;">CORRIENTE (≤ 12m)</strong>
                <span class="text-xs muted">Antes: circulante / corto plazo</span>
                <span class="text-xs">Efectivo, inventarios, cuentas a 30 días.</span>
              </div>
              <div class="visual-detail" style="background:rgba(37,99,235,0.1); border-top:3px solid #2563eb;">
                <strong style="color:#2563eb; font-size:12px;">NO CORRIENTE (> 12m)</strong>
                <span class="text-xs muted">Incluye "activo fijo" / largo plazo</span>
                <span class="text-xs">Equipo, vehículos, préstamos a 5 años.</span>
              </div>
            </div>
          </div>
        </div>
      `
    };
  }

  if (unitId === 'u2') {
    return {
      unitNumber: 2,
      title: 'Infografía · Unidad 2: Partida Doble y Libro Diario',
      subtitle: 'Reglas del Debe y Haber, Asientos Cuadrados y Base de Devengo',
      html: `
        <div class="infographic-poster">
          <div class="info-banner" style="background:${accent}; color:var(--primary-fg);">
            <div style="font-size:11px; font-weight:800; letter-spacing:0.08em; opacity:0.9;">INFOGRAFÍA RESUMEN · UNIDAD 2</div>
            <h2 style="font-size:18px; margin-top:4px; color:inherit;">El Motor de la Partida Doble</h2>
            <p style="font-size:12px; opacity:0.9; margin-top:2px;">Naturaleza de Cuentas · Libro Diario · Devengo</p>
          </div>

          <div class="info-block">
            <div class="info-block-title">1. Truco Visual: ¿Dónde AUMENTA cada cuenta?</div>
            <svg viewBox="0 0 340 112" width="100%" style="display:block;">
              <rect x="8" y="8" width="156" height="96" rx="12" fill="rgba(15,118,110,0.13)" stroke="#0f766e" stroke-width="1.8"/>
              <text x="86" y="29" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f766e">DEBE (+ Izquierda)</text>
              <text x="86" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">Truco: "AG"</text>
              <rect x="22" y="54" width="128" height="18" rx="6" fill="var(--surface)"/>
              <text x="86" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Activos (+)</text>
              <rect x="22" y="77" width="128" height="18" rx="6" fill="var(--surface)"/>
              <text x="86" y="89" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Gastos (+)</text>

              <rect x="176" y="8" width="156" height="96" rx="12" fill="rgba(37,99,235,0.13)" stroke="#2563eb" stroke-width="1.8"/>
              <text x="254" y="29" text-anchor="middle" font-size="11.5" font-weight="900" fill="#2563eb">HABER (+ Derecha)</text>
              <text x="254" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">Truco: "PPI"</text>
              <rect x="190" y="52" width="128" height="15" rx="5" fill="var(--surface)"/>
              <text x="254" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Pasivos (+)</text>
              <rect x="190" y="70" width="128" height="15" rx="5" fill="var(--surface)"/>
              <text x="254" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Patrimonio (+)</text>
              <rect x="190" y="88" width="128" height="15" rx="5" fill="var(--surface)"/>
              <text x="254" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Ingresos (+)</text>
            </svg>
          </div>

          <div class="info-block">
            <div class="info-block-title">2. Anatomía de un Asiento de Diario</div>
            <div class="card-flush" style="box-shadow:none;">
              <div class="stmt-row bold"><span>Cuenta</span><span>Debe / Haber</span></div>
              <div class="stmt-row"><span>Efectivo y Bancos (Activo +)</span><strong style="color:#0f766e;">DEBE ${fmtMoney(5000, c)}</strong></div>
              <div class="stmt-row"><span>&nbsp;&nbsp;&nbsp;Capital Social (Patrimonio +)</span><strong style="color:#2563eb;">HABER ${fmtMoney(5000, c)}</strong></div>
              <div class="stmt-row bold"><span>Regla inquebrantable</span><span style="color:var(--success);">Total Debe = Total Haber ✓</span></div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title">3. Contado vs. Crédito (Devengo NIIF 2.36)</div>
            <div class="info-formula">• <strong>Venta al crédito:</strong> Debe <em>Cuentas por Cobrar</em> / Haber <em>Ingresos</em></div>
            <div class="info-formula" style="margin-top:6px;">• <strong>Compra al crédito:</strong> Debe <em>Inventarios</em> / Haber <em>Cuentas por Pagar</em></div>
          </div>
        </div>
      `
    };
  }

  if (unitId === 'u3') {
    const base = 1000;
    const taxSale = r2((base * vatRate) / 100);
    const buyBase = 600;
    const taxBuy = r2((buyBase * vatRate) / 100);
    const netTax = r2(taxSale - taxBuy);

    return {
      unitNumber: 3,
      title: `Infografía · Unidad 3: ${vatName} (${vatRate}%) y Mayorización`,
      subtitle: `Débito vs. Crédito Fiscal, Cuentas T y Balance de Comprobación`,
      html: `
        <div class="infographic-poster">
          <div class="info-banner" style="background:${accent}; color:var(--primary-fg);">
            <div style="font-size:11px; font-weight:800; letter-spacing:0.08em; opacity:0.9;">INFOGRAFÍA RESUMEN · UNIDAD 3</div>
            <h2 style="font-size:18px; margin-top:4px; color:inherit;">${esc(vatName)} (${vatRate}%) y Libro Mayor</h2>
            <p style="font-size:12px; opacity:0.9; margin-top:2px;">Liquidación Fiscal · Cuentas T · Balance de Comprobación</p>
          </div>

          <div class="info-block">
            <div class="info-block-title">1. Flujo del ${esc(vatName)} (${vatRate}%)</div>
            <svg viewBox="0 0 340 110" width="100%" style="display:block;">
              <rect x="6" y="10" width="102" height="62" rx="10" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="1.6"/>
              <text x="57" y="30" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">DÉBITO FISCAL</text>
              <text x="57" y="45" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">Cobrado en ventas</text>
              <text x="57" y="62" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">${fmtMoney(taxSale, c)}</text>

              <text x="118" y="45" text-anchor="middle" font-size="16" font-weight="900" fill="var(--text-muted)">−</text>

              <rect x="128" y="10" width="102" height="62" rx="10" fill="rgba(15,118,110,0.12)" stroke="#0f766e" stroke-width="1.6"/>
              <text x="179" y="30" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">CRÉDITO FISCAL</text>
              <text x="179" y="45" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">Pagado en compras</text>
              <text x="179" y="62" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f766e">${fmtMoney(taxBuy, c)}</text>

              <text x="240" y="45" text-anchor="middle" font-size="16" font-weight="900" fill="var(--text-muted)">=</text>

              <rect x="250" y="10" width="84" height="62" rx="10" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.8"/>
              <text x="292" y="30" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">NETO FISCO</text>
              <text x="292" y="45" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">A declarar</text>
              <text x="292" y="62" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">${fmtMoney(netTax, c)}</text>

              <text x="170" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">El ${esc(vatName)} en ventas es Pasivo (Haber); en compras es Activo (Debe).</text>
            </svg>
          </div>

          <div class="info-block">
            <div class="info-block-title">2. De Asientos a Cuentas T y Balance de Comprobación</div>
            <div class="info-formula"><strong>Paso 1 · Libro Diario:</strong> Registra cada transacción día a día.</div>
            <div class="info-formula" style="margin-top:6px;"><strong>Paso 2 · Cuenta T (Mayor):</strong> Agrupa Debe y Haber de una cuenta y calcula su Saldo Final.</div>
            <div class="info-formula" style="margin-top:6px;"><strong>Paso 3 · Balance de Comprobación:</strong> Verifica que Suma Saldos Deudores = Suma Saldos Acreedores.</div>
          </div>
        </div>
      `
    };
  }

  // Unit 4 Infographic
  const preTax = 2000;
  const taxInc = r2((preTax * incRate) / 100);
  const net = r2(preTax - taxInc);

  return {
    unitNumber: 4,
    title: 'Infografía · Unidad 4: Estados Financieros NIIF PYMES',
    subtitle: `Cómo se conectan el Estado de Resultados (${incName} ${incRate}%) y el Balance`,
    html: `
      <div class="infographic-poster">
        <div class="info-banner" style="background:${accent}; color:var(--primary-fg);">
          <div style="font-size:11px; font-weight:800; letter-spacing:0.08em; opacity:0.9;">INFOGRAFÍA RESUMEN · UNIDAD 4</div>
          <h2 style="font-size:18px; margin-top:4px; color:inherit;">Estados Financieros NIIF para PYMES</h2>
          <p style="font-size:12px; opacity:0.9; margin-top:2px;">Secciones 4, 5 y 29 · De Resultados a Situación Financiera</p>
        </div>

        <div class="info-block">
          <div class="info-block-title">1. Cascada del Estado del Resultado Integral (Sección 5)</div>
          <div class="card-flush" style="box-shadow:none;">
            <div class="stmt-row"><span>Ingresos por Ventas</span><strong class="tabular">${fmtMoney(5000, c)}</strong></div>
            <div class="stmt-row"><span>(−) Costo de Ventas y Gastos Operativos</span><span class="tabular">(${fmtMoney(3000, c)})</span></div>
            <div class="stmt-row bold"><span>Utilidad antes de Impuestos</span><span class="tabular">${fmtMoney(preTax, c)}</span></div>
            <div class="stmt-row"><span>(−) ${esc(incName)} (${incRate}% sobre utilidad)</span><span class="tabular" style="color:var(--error);">(${fmtMoney(taxInc, c)})</span></div>
            <div class="stmt-row bold" style="color:var(--success);"><span>= UTILIDAD NETA DEL PERIODO</span><span class="tabular">${fmtMoney(net, c)}</span></div>
          </div>
        </div>

        <div class="info-block">
          <div class="info-block-title">2. El Puente hacia el Estado de Situación Financiera (Sección 4)</div>
          <svg viewBox="0 0 340 104" width="100%" style="display:block;">
            <rect x="8" y="14" width="136" height="74" rx="11" fill="rgba(21,128,61,0.12)" stroke="#15803d" stroke-width="1.8"/>
            <text x="76" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">ESTADO DE RESULTADOS</text>
            <text x="76" y="55" text-anchor="middle" font-size="9" fill="var(--text-muted)">Calcula la</text>
            <text x="76" y="73" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">Utilidad Neta</text>

            <path d="M150 51 L184 51" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/>
            <polygon points="182,44 194,51 182,58" fill="var(--primary)"/>

            <rect x="196" y="14" width="136" height="74" rx="11" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.8"/>
            <text x="264" y="37" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">SITUACIÓN FINANCIERA</text>
            <text x="264" y="54" text-anchor="middle" font-size="9" fill="var(--text-muted)">Se suma dentro del</text>
            <text x="264" y="73" text-anchor="middle" font-size="11" font-weight="900" fill="#2563eb">PATRIMONIO ✓</text>
          </svg>
        </div>

        <div class="info-block">
          <div class="info-block-title">3. Regla Final de Cierre NIIF PYMES</div>
          <div class="info-formula">
            <strong>Activo Corriente + No Corriente</strong> = <strong>Pasivo Corriente + No Corriente + Patrimonio</strong>
          </div>
        </div>
      </div>
    `
  };
}
