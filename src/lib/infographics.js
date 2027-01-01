import { esc, fmtMoney, r2 } from './storage.js';
import { getTaxCtx } from '../data/curriculum.js';
import { getMascotInfo, renderMascotSVG } from './mascot.js';

function renderMascotTip(profile, accent, mood, heading, text) {
  const mascot = getMascotInfo(profile.gender);
  return `
    <div class="info-mascot-tip">
      <div class="info-mascot-tip-avatar">
        ${renderMascotSVG(profile.gender, accent, mood, 48)}
      </div>
      <div class="info-mascot-tip-body">
        <strong style="color:var(--primary); font-size:12px;">${esc(mascot.name)} · ${esc(heading)}</strong>
        <span>${text}</span>
      </div>
    </div>
  `;
}

function renderHeroBanner(profile, accent, unitNum, title, subtitle, pills, mood = 'happy') {
  const mascot = getMascotInfo(profile.gender);
  return `
    <div class="info-banner" style="background:linear-gradient(135deg, ${accent}, var(--primary-dark)); color:var(--primary-fg);">
      <div class="info-hero-row">
        <div class="info-hero-mascot">
          ${renderMascotSVG(profile.gender, accent, mood, 68)}
        </div>
        <div style="min-width:0; flex:1;">
          <div style="font-size:10.5px; font-weight:800; letter-spacing:0.08em; opacity:0.9;">
            INFOGRAFÍA MAESTRA · UNIDAD ${unitNum}
          </div>
          <h2 style="font-size:17.5px; margin-top:3px; color:inherit; line-height:1.2;">${title}</h2>
          <p style="font-size:11.8px; opacity:0.92; margin-top:4px; line-height:1.35;">${subtitle}</p>
        </div>
      </div>
      <div class="info-niif-pills">
        <span class="info-niif-pill">Guía: ${esc(mascot.name)}</span>
        ${pills.map((p) => `<span class="info-niif-pill">${esc(p)}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderChecklistFooter(profile, accent, items, closingLine) {
  const mascot = getMascotInfo(profile.gender);
  const studentName = profile.name ? `, ${esc(profile.name)}` : '';
  return `
    <div class="info-block">
      <div class="info-block-title"><span class="info-block-num">✓</span> Checklist de Dominio</div>
      <div class="info-checklist">
        ${items
          .map(
            (it) => `
          <div class="info-check-item">
            <span class="info-check-dot">✓</span>
            <span>${it}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
    <div class="info-footer-note">
      <div style="flex-shrink:0;">
        ${renderMascotSVG(profile.gender, accent, 'celebrate', 50)}
      </div>
      <div style="min-width:0; font-size:12px; line-height:1.4;">
        <strong style="color:var(--primary);">${esc(mascot.name)} te felicita${studentName}:</strong>
        <span class="muted"> ${closingLine}</span>
      </div>
    </div>
  `;
}

/**
 * Renders an extended, rich educational Infographic Poster for each of the 4 units,
 * personalized with the user's mascot (Don Trazo or Plumi), accent color, currency, and tax rates.
 */
export function renderUnitInfographic(unitId, profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);
  const accent = profile.accentColor || '#0f766e';
  const mascot = getMascotInfo(profile.gender);

  // ==================== UNIDAD 1 ====================
  if (unitId === 'u1') {
    return {
      unitNumber: 1,
      title: 'Infografía · Unidad 1: Contabilidad desde Cero',
      subtitle: 'Los 5 elementos, Ecuación Contable, Principio de Entidad y Corriente vs. No Corriente (NIIF PYMES)',
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            1,
            'Los Cimientos de la Contabilidad',
            'Todo lo esencial para leer cualquier negocio con claridad desde el primer día.',
            ['NIIF PYMES Sec. 2', 'Sección 4', 'Entidad Separada'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Los 5 Grandes Elementos Contables</div>
            <svg viewBox="0 0 340 156" width="100%" style="display:block;">
              <rect x="4" y="6" width="106" height="66" rx="11" fill="rgba(15,118,110,0.13)" stroke="#0f766e" stroke-width="1.6"/>
              <text x="57" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f766e">ACTIVO</text>
              <text x="57" y="38" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">Lo que TIENES</text>
              <text x="57" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Caja, bancos,</text>
              <text x="57" y="62" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">inventario, equipo</text>

              <rect x="117" y="6" width="106" height="66" rx="11" fill="rgba(217,119,6,0.13)" stroke="#d97706" stroke-width="1.6"/>
              <text x="170" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b45309">PASIVO</text>
              <text x="170" y="38" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">Lo que DEBES</text>
              <text x="170" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Proveedores, bancos,</text>
              <text x="170" y="62" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">impuestos por pagar</text>

              <rect x="230" y="6" width="106" height="66" rx="11" fill="rgba(37,99,235,0.13)" stroke="#2563eb" stroke-width="1.6"/>
              <text x="283" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#2563eb">PATRIMONIO</text>
              <text x="283" y="38" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">Lo 100% TUYO</text>
              <text x="283" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Capital aportado</text>
              <text x="283" y="62" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">+ utilidades netas</text>

              <rect x="14" y="84" width="150" height="64" rx="11" fill="rgba(21,128,61,0.13)" stroke="#15803d" stroke-width="1.6"/>
              <text x="89" y="103" text-anchor="middle" font-size="10.5" font-weight="900" fill="#15803d">INGRESOS (+)</text>
              <text x="89" y="117" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">Lo que gana el negocio</text>
              <text x="89" y="131" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Ventas de bienes y servicios</text>
              <text x="89" y="142" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">(hacen crecer el Patrimonio)</text>

              <rect x="176" y="84" width="150" height="64" rx="11" fill="rgba(220,38,38,0.13)" stroke="#dc2626" stroke-width="1.6"/>
              <text x="251" y="103" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">GASTOS Y COSTOS (−)</text>
              <text x="251" y="117" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">Consumo para operar</text>
              <text x="251" y="131" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Alquiler, sueldos, luz, costo</text>
              <text x="251" y="142" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">(reducen el Patrimonio)</text>
            </svg>
            <div class="info-formula">
              <strong>Principio de Entidad Contable:</strong> El negocio es una persona financiera independiente. Nunca mezcles tus gastos personales (supermercado, ropa) con los libros de la PYME.
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Las Tres Fórmulas de Oro</div>
            <div class="info-formula">
              <strong>1. Ecuación Contable:</strong> Activo = Pasivo + Patrimonio<br/>
              <span class="text-xs muted">Todo recurso del negocio se financió con deuda (Pasivo) o con dinero propio (Patrimonio).</span>
            </div>
            <div class="info-formula">
              <strong>2. Valor Neto Real:</strong> Patrimonio = Activo − Pasivo<br/>
              <span class="text-xs muted">Si hoy pagaras todas tus deudas con tus activos, lo que sobra es tu patrimonio real.</span>
            </div>
            <div class="info-formula">
              <strong>3. Resultado del Periodo:</strong> Ingresos − Costos y Gastos = Utilidad (o Pérdida)
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">3</span> Caso Práctico: "Cafetería El Grano"</div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Foto inicial del negocio</span>
                <span class="tag-badge">Balanza cuadrada ✓</span>
              </div>
              <div class="info-case-body">
                <div class="card-flush" style="box-shadow:none;">
                  <div class="stmt-row"><span>Efectivo en Bancos + Máquina de café</span><strong class="tabular" style="color:#0f766e;">${fmtMoney(2500, c)} + ${fmtMoney(5500, c)}</strong></div>
                  <div class="stmt-row bold"><span>TOTAL ACTIVOS</span><span class="tabular" style="color:#0f766e;">${fmtMoney(8000, c)}</span></div>
                  <div class="stmt-row"><span>Préstamo bancario (Pasivo)</span><strong class="tabular" style="color:#b45309;">${fmtMoney(3000, c)}</strong></div>
                  <div class="stmt-row"><span>Aporte propio del dueño (Patrimonio)</span><strong class="tabular" style="color:#2563eb;">${fmtMoney(5000, c)}</strong></div>
                  <div class="stmt-row bold"><span>PASIVO + PATRIMONIO</span><span class="tabular" style="color:var(--success);">${fmtMoney(8000, c)} ✓</span></div>
                </div>
                <div class="text-xs muted">
                  Aunque el negocio tiene <strong>${fmtMoney(8000, c)}</strong> en activos, lo que realmente pertenece al dueño es <strong>${fmtMoney(5000, c)}</strong>.
                </div>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">4</span> El Reloj de los 12 Meses (NIIF Sección 4)</div>
            <div class="grid-2">
              <div class="visual-detail" style="background:rgba(15,118,110,0.09); border-top:3px solid #0f766e;">
                <strong style="color:#0f766e; font-size:12px;">CORRIENTE (≤ 12 meses)</strong>
                <span class="text-xs muted">Antes: circulante / corto plazo</span>
                <span class="text-xs"><strong>Activos:</strong> Efectivo, bancos, clientes (CxC), inventarios.</span>
                <span class="text-xs"><strong>Pasivos:</strong> Proveedores, salarios, ${esc(vatName)} por pagar.</span>
              </div>
              <div class="visual-detail" style="background:rgba(37,99,235,0.09); border-top:3px solid #2563eb;">
                <strong style="color:#2563eb; font-size:12px;">NO CORRIENTE (> 12 meses)</strong>
                <span class="text-xs muted">Incluye "activo fijo" / largo plazo</span>
                <span class="text-xs"><strong>Activos:</strong> Equipo, vehículos, muebles, terrenos (PPE).</span>
                <span class="text-xs"><strong>Pasivos:</strong> Préstamos a 3–5 años, hipotecas.</span>
              </div>
            </div>
            ${renderMascotTip(
              profile,
              accent,
              'idle',
              'Dato técnico NIIF PYMES',
              `En NIIF para PYMES (Sección 4.4) ya no se usan los títulos antiguos "Activo Fijo" o "Pasivo a Corto Plazo". El estándar internacional divide todo en <strong>Corriente</strong> (≤ 12 meses) y <strong>No Corriente</strong> (> 12 meses).`
            )}
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">5</span> Errores Típicos vs. Práctica Correcta</div>
            <div class="info-mistake-list">
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ "Pedí un préstamo de ${fmtMoney(3000, c)}, ¡ya tuve ingresos!"</span>
                <span class="info-mistake-good">✓ Un préstamo NO es ingreso: sube tu Activo (Bancos) y sube tu Pasivo (Deuda) por igual.</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ "Si hay dinero en caja, significa que el negocio ganó."</span>
                <span class="info-mistake-good">✓ Caja mide liquidez; la ganancia se calcula con Ingresos menos Gastos.</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ "Pagué el súper de mi casa con la tarjeta de la empresa."</span>
                <span class="info-mistake-good">✓ Mantén cuentas separadas; si retiras dinero personal, regístralo como retiro de Patrimonio.</span>
              </div>
            </div>
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              'Identificas sin dudar si una cuenta es Activo, Pasivo, Patrimonio, Ingreso o Gasto.',
              'Aplicas <strong>Activo = Pasivo + Patrimonio</strong> para comprobar cualquier situación financiera.',
              'Clasificas correctamente en <strong>Corriente</strong> y <strong>No Corriente</strong> según el horizonte de 12 meses.'
            ],
            '¡Con estos cimientos claros ya estás listo para construir asientos contables en la Unidad 2!'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 2 ====================
  if (unitId === 'u2') {
    return {
      unitNumber: 2,
      title: 'Infografía · Unidad 2: Partida Doble y Libro Diario',
      subtitle: 'Naturaleza de cuentas, matriz Debe/Haber, asientos reales y Base de Devengo (Sección 2.36)',
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            2,
            'El Motor de la Partida Doble',
            'Domina el Debe, el Haber y el Libro Diario para registrar operaciones reales sin fallar.',
            ['Partida Doble', 'Libro Diario', 'Devengo Sec. 2.36'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Truco Visual: ¿Dónde AUMENTA cada cuenta?</div>
            <svg viewBox="0 0 340 124" width="100%" style="display:block;">
              <rect x="6" y="8" width="158" height="108" rx="12" fill="rgba(15,118,110,0.12)" stroke="#0f766e" stroke-width="1.8"/>
              <text x="85" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f766e">DEBE (+ Izquierda)</text>
              <text x="85" y="43" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-muted)">Memoriza: "AG" (Deudoras)</text>
              <rect x="20" y="53" width="130" height="22" rx="7" fill="var(--surface)"/>
              <text x="85" y="67" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Activos (+)</text>
              <rect x="20" y="82" width="130" height="22" rx="7" fill="var(--surface)"/>
              <text x="85" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Gastos y Costos (+)</text>

              <rect x="176" y="8" width="158" height="108" rx="12" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.8"/>
              <text x="255" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#2563eb">HABER (+ Derecha)</text>
              <text x="255" y="43" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-muted)">Memoriza: "PPI" (Acreedoras)</text>
              <rect x="190" y="51" width="130" height="18" rx="6" fill="var(--surface)"/>
              <text x="255" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Pasivos (+)</text>
              <rect x="190" y="72" width="130" height="18" rx="6" fill="var(--surface)"/>
              <text x="255" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Patrimonio (+)</text>
              <rect x="190" y="93" width="130" height="18" rx="6" fill="var(--surface)"/>
              <text x="255" y="105" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">Ingresos (+)</text>
            </svg>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Tabla Maestra de Naturaleza de Cuentas</div>
            <table class="info-matrix">
              <thead>
                <tr>
                  <th>Elemento</th>
                  <th>Aumenta (+)</th>
                  <th>Disminuye (−)</th>
                  <th>Saldo Normal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Activo</strong></td>
                  <td><span class="info-pill-debe">DEBE</span></td>
                  <td><span class="info-pill-haber">HABER</span></td>
                  <td>Deudor</td>
                </tr>
                <tr>
                  <td><strong>Gastos / Costos</strong></td>
                  <td><span class="info-pill-debe">DEBE</span></td>
                  <td><span class="info-pill-haber">HABER</span></td>
                  <td>Deudor</td>
                </tr>
                <tr>
                  <td><strong>Pasivo</strong></td>
                  <td><span class="info-pill-haber">HABER</span></td>
                  <td><span class="info-pill-debe">DEBE</span></td>
                  <td>Acreedor</td>
                </tr>
                <tr>
                  <td><strong>Patrimonio</strong></td>
                  <td><span class="info-pill-haber">HABER</span></td>
                  <td><span class="info-pill-debe">DEBE</span></td>
                  <td>Acreedor</td>
                </tr>
                <tr>
                  <td><strong>Ingresos</strong></td>
                  <td><span class="info-pill-haber">HABER</span></td>
                  <td><span class="info-pill-debe">DEBE</span></td>
                  <td>Acreedor</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">3</span> Tres Asientos Reales de Libro Diario</div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Asiento A · Aporte de capital en bancos</span>
                <span class="tabular" style="color:var(--success);">${fmtMoney(5000, c)} ✓</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Bancos (Activo +)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(5000, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Capital Social (Patrimonio +)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(5000, c)}</strong></div>
              </div>
            </div>

            <div class="info-case-box">
              <div class="info-case-head">
                <span>Asiento B · Venta al crédito a 30 días</span>
                <span class="tabular" style="color:var(--success);">${fmtMoney(1800, c)} ✓</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Cuentas por Cobrar (Activo +)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(1800, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Ingresos por Ventas (Ingreso +)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(1800, c)}</strong></div>
              </div>
            </div>

            <div class="info-case-box">
              <div class="info-case-head">
                <span>Asiento C · Compra de inventario mixta</span>
                <span class="tabular" style="color:var(--success);">${fmtMoney(1200, c)} ✓</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Inventarios (Activo +)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(1200, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Bancos (Activo −)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(600, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Cuentas por Pagar (Pasivo +)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(600, c)}</strong></div>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">4</span> Base de Devengo (NIIF Sección 2.36)</div>
            <div class="grid-2">
              <div class="visual-detail" style="background:rgba(21,128,61,0.09); border-top:3px solid #15803d;">
                <strong style="color:#15803d; font-size:12px;">✓ BASE DE DEVENGO (NIIF)</strong>
                <span class="text-xs">Registras ingresos y gastos <strong>cuando ocurren</strong>, aunque el pago o cobro sea después.</span>
              </div>
              <div class="visual-detail" style="background:rgba(220,38,38,0.08); border-top:3px solid #dc2626;">
                <strong style="color:#dc2626; font-size:12px;">✕ SOLO EFECTIVO</strong>
                <span class="text-xs">Ignora facturas por cobrar y deudas pendientes; distorsiona la utilidad real del mes.</span>
              </div>
            </div>
            ${renderMascotTip(
              profile,
              accent,
              'idle',
              'Método de las 2 preguntas',
              `Cuando armes un asiento, pregúntate: <strong>1) ¿Qué entró o qué gasto nació?</strong> (suele ir al <strong>DEBE</strong>). <strong>2) ¿De dónde salió el dinero o qué deuda/venta se generó?</strong> (suele ir al <strong>HABER</strong>).`
            )}
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">5</span> Errores Típicos vs. Práctica Correcta</div>
            <div class="info-mistake-list">
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Creer que "DEBE" significa "deuda" y "HABER" significa "tener".</span>
                <span class="info-mistake-good">✓ Son solo los nombres de las dos columnas: Izquierda (Debe) y Derecha (Haber).</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Esperar a que el cliente pague en efectivo para registrar la venta.</span>
                <span class="info-mistake-good">✓ Bajo Devengo, la venta se registra el día que entregas el bien o prestas el servicio.</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Guardar un asiento donde Total Debe ≠ Total Haber.</span>
                <span class="info-mistake-good">✓ Regla inquebrantable de Luca Pacioli: la suma del Debe siempre iguala a la del Haber.</span>
              </div>
            </div>
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              'Recuerdas al instante la regla <strong>AG (Debe +)</strong> y <strong>PPI (Haber +)</strong>.',
              'Puedes construir asientos simples y compuestos (3 o más líneas) siempre cuadrados.',
              'Registras ventas y compras al crédito en la fecha real aplicando la <strong>Base de Devengo</strong>.'
            ],
            '¡Ya hablas el idioma del Libro Diario! En la Unidad 3 sumaremos impuestos y Cuentas T.'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 3 ====================
  if (unitId === 'u3') {
    const saleBase = 4000;
    const taxSale = r2((saleBase * vatRate) / 100);
    const totalSale = r2(saleBase + taxSale);
    const buyBase = 2500;
    const taxBuy = r2((buyBase * vatRate) / 100);
    const totalBuy = r2(buyBase + taxBuy);
    const netTax = r2(taxSale - taxBuy);
    const netBank = r2(totalSale - totalBuy);

    return {
      unitNumber: 3,
      title: `Infografía · Unidad 3: ${vatName} (${vatRate}%) y Mayorización`,
      subtitle: `Débito vs. Crédito Fiscal, Cuentas T y Balance de Comprobación con tu tasa de ${vatName}`,
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            3,
            `${esc(vatName)} (${vatRate}%) y Libro Mayor`,
            `Cómo separar el ${esc(vatName)} de tus ventas, mayorizar en Cuentas T y cuadrar el Balance de Comprobación.`,
            [`${vatName} ${vatRate}%`, 'Cuentas T', 'Balance de Comprobación'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Liquidación Mensual del ${esc(vatName)} (${vatRate}%)</div>
            <svg viewBox="0 0 340 124" width="100%" style="display:block;">
              <rect x="4" y="8" width="104" height="72" rx="11" fill="rgba(220,38,38,0.11)" stroke="#dc2626" stroke-width="1.6"/>
              <text x="56" y="25" text-anchor="middle" font-size="9.2" font-weight="900" fill="#dc2626">DÉBITO FISCAL</text>
              <text x="56" y="39" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Ventas ${fmtMoney(saleBase, c)}</text>
              <text x="56" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">(Pasivo · Haber)</text>
              <text x="56" y="69" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">${fmtMoney(taxSale, c)}</text>

              <text x="116" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="var(--text-muted)">−</text>

              <rect x="124" y="8" width="104" height="72" rx="11" fill="rgba(15,118,110,0.11)" stroke="#0f766e" stroke-width="1.6"/>
              <text x="176" y="25" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f766e">CRÉDITO FISCAL</text>
              <text x="176" y="39" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">Compras ${fmtMoney(buyBase, c)}</text>
              <text x="176" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">(Activo · Debe)</text>
              <text x="176" y="69" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f766e">${fmtMoney(taxBuy, c)}</text>

              <text x="236" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="var(--text-muted)">=</text>

              <rect x="244" y="8" width="92" height="72" rx="11" fill="rgba(217,119,6,0.13)" stroke="#d97706" stroke-width="1.8"/>
              <text x="290" y="25" text-anchor="middle" font-size="9.2" font-weight="900" fill="#b45309">NETO FISCO</text>
              <text x="290" y="39" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">A declarar</text>
              <text x="290" y="51" text-anchor="middle" font-size="7.8" fill="var(--text-muted)">al Estado</text>
              <text x="290" y="69" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">${fmtMoney(netTax, c)}</text>

              <rect x="10" y="90" width="320" height="26" rx="8" fill="var(--surface-alt)"/>
              <text x="170" y="106" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--text)">
                La PYME actúa como recaudador: el ${esc(vatName)} cobrado NO es ganancia propia.
              </text>
            </svg>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Dos Escenarios al Cierre de Mes</div>
            <div class="grid-2">
              <div class="visual-detail" style="background:rgba(217,119,6,0.1); border-top:3px solid #d97706;">
                <strong style="color:#b45309; font-size:11.8px;">Débito > Crédito</strong>
                <span class="text-xs"><strong>${esc(vatName)} por Pagar</strong> (Pasivo Corriente). Se paga la diferencia al fisco en el plazo mensual.</span>
              </div>
              <div class="visual-detail" style="background:rgba(21,128,61,0.1); border-top:3px solid #15803d;">
                <strong style="color:#15803d; font-size:11.8px;">Crédito > Débito</strong>
                <span class="text-xs"><strong>Saldo a Favor</strong> (Activo Corriente). Se guarda para rebajar el ${esc(vatName)} del mes siguiente.</span>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">3</span> Asiento con ${esc(vatName)} y Cuentas T Visuales</div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Asiento · Venta de contado + ${esc(vatName)} (${vatRate}%)</span>
                <span class="tabular" style="color:var(--success);">${fmtMoney(totalSale, c)} ✓</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>1102 Bancos (Activo +)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(totalSale, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;4101 Ingresos por Ventas (Ingreso +)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(saleBase, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;2102 ${esc(vatName)} Débito Fiscal (Pasivo +)</span><strong class="tabular" style="color:#dc2626;">HABER ${fmtMoney(taxSale, c)}</strong></div>
              </div>
            </div>

            <div class="info-t-wrap">
              <div class="info-t-card">
                <div class="info-t-title">1102 · Bancos (Activo)</div>
                <div class="info-t-cols tabular">
                  <div class="info-t-col">
                    <span class="muted" style="font-size:10px;">DEBE (+)</span>
                    <span>${fmtMoney(totalSale, c)}</span>
                  </div>
                  <div class="info-t-col">
                    <span class="muted" style="font-size:10px;">HABER (−)</span>
                    <span>${fmtMoney(totalBuy, c)}</span>
                  </div>
                </div>
                <div class="info-t-foot tabular">Saldo Deudor: ${fmtMoney(netBank, c)}</div>
              </div>

              <div class="info-t-card">
                <div class="info-t-title">${esc(vatName)} Neto (Liquidación)</div>
                <div class="info-t-cols tabular">
                  <div class="info-t-col">
                    <span class="muted" style="font-size:10px;">CRÉDITO</span>
                    <span>${fmtMoney(taxBuy, c)}</span>
                  </div>
                  <div class="info-t-col">
                    <span class="muted" style="font-size:10px;">DÉBITO</span>
                    <span>${fmtMoney(taxSale, c)}</span>
                  </div>
                </div>
                <div class="info-t-foot tabular" style="color:#b45309;">A Pagar: ${fmtMoney(netTax, c)}</div>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">4</span> El Ciclo Contable del Periodo en 4 Pasos</div>
            <div class="info-formula"><strong>Paso 1 · Comprobantes:</strong> Facturas electrónicas, recibos y estados bancarios respaldan cada operación.</div>
            <div class="info-formula"><strong>Paso 2 · Libro Diario:</strong> Se registran cronológicamente los asientos cuadrados (Debe = Haber).</div>
            <div class="info-formula"><strong>Paso 3 · Libro Mayor (Cuentas T):</strong> Cada cuenta acumula sus débitos y créditos para obtener su saldo final.</div>
            <div class="info-formula"><strong>Paso 4 · Balance de Comprobación:</strong> Lista todos los saldos y verifica que <strong>∑ Saldos Deudores = ∑ Saldos Acreedores</strong>.</div>
            ${renderMascotTip(
              profile,
              accent,
              'idle',
              'Ojo con el Balance de Comprobación',
              `Que el Balance de Comprobación cuadre confirma que no hubo errores aritméticos, pero <strong>siempre revisa la clasificación</strong> (por ejemplo, no registrar una compra de equipo como gasto de oficina).`
            )}
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">5</span> Errores Típicos vs. Práctica Correcta</div>
            <div class="info-mistake-list">
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Registrar el total facturado (${fmtMoney(totalSale, c)}) como ingreso de ventas.</span>
                <span class="info-mistake-good">✓ El ingreso real es solo la base (${fmtMoney(saleBase, c)}); los ${fmtMoney(taxSale, c)} de ${esc(vatName)} van a Pasivo.</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Olvidar rebajar el ${esc(vatName)} pagado a proveedores al declarar.</span>
                <span class="info-mistake-good">✓ Siempre compensa tu Crédito Fiscal (${fmtMoney(taxBuy, c)}) para pagar únicamente el neto (${fmtMoney(netTax, c)}).</span>
              </div>
              <div class="info-mistake-card">
                <span class="info-mistake-bad">✕ Sumar saldos de cuentas de distinta naturaleza sin separar Deudor/Acreedor.</span>
                <span class="info-mistake-good">✓ En cada Cuenta T: Saldo = Lado Mayor − Lado Menor, conservando el lado del mayor.</span>
              </div>
            </div>
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              `Separas correctamente el ${esc(vatName)} (${vatRate}%) del ingreso en ventas y del costo en compras.`,
              `Calculas el saldo neto a declarar (Débito − Crédito Fiscal) o Saldo a Favor.`,
              'Sabes trasladar asientos del Diario a Cuentas T y validar el Balance de Comprobación.'
            ],
            '¡Excelente manejo fiscal! Ahora en la Unidad 4 transformarás esos saldos en Estados Financieros NIIF.'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 4 ====================
  if (unitId === 'u4') {
    const rev = 12000;
    const cogs = 5200;
    const gross = r2(rev - cogs);
    const opex = 3800;
    const preTax = r2(gross - opex);
    const taxInc = r2((preTax * incRate) / 100);
    const net = r2(preTax - taxInc);
    const initialCap = 10000;
    const totalEquity = r2(initialCap + net);
    const otherLiab = 4000;
    const totalLiab = r2(otherLiab + taxInc);
    const totalAssets = r2(totalLiab + totalEquity);

    return {
    unitNumber: 4,
    title: 'Infografía · Unidad 4: Estados Financieros NIIF PYMES',
    subtitle: `Secciones 3, 4, 5, 6, 7 y 29 · De Resultados e ${incName} (${incRate}%) hasta Situación Financiera`,
    html: `
      <div class="infographic-poster">
        ${renderHeroBanner(
          profile,
          accent,
          4,
          'Estados Financieros NIIF para PYMES',
          'Cómo se integran los 4 estados financieros obligatorios para tomar decisiones reales.',
          ['Sec. 4 Situación', 'Sec. 5 Resultados', 'Sec. 6 y 7', `Sec. 29 ${incName}`],
          'celebrate'
        )}

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">1</span> Los 4 Estados Financieros (NIIF Sección 3.17)</div>
          <div class="grid-2">
            <div class="visual-detail" style="background:rgba(37,99,235,0.09); border-top:3px solid #2563eb;">
              <strong style="color:#2563eb; font-size:11.5px;">1. Situación Financiera</strong>
              <span class="text-xs muted">Sección 4 · "La fotografía"</span>
              <span class="text-xs">Muestra Activos, Pasivos y Patrimonio a una fecha exacta.</span>
            </div>
            <div class="visual-detail" style="background:rgba(21,128,61,0.09); border-top:3px solid #15803d;">
              <strong style="color:#15803d; font-size:11.5px;">2. Resultado Integral</strong>
              <span class="text-xs muted">Sección 5 · "La película"</span>
              <span class="text-xs">Mide Ingresos, Costos, Gastos e ${esc(incName)} del periodo.</span>
            </div>
            <div class="visual-detail" style="background:rgba(147,51,234,0.09); border-top:3px solid #7e22ce;">
              <strong style="color:#7e22ce; font-size:11.5px;">3. Cambios en Patrimonio</strong>
              <span class="text-xs muted">Sección 6 · "El capital"</span>
              <span class="text-xs">Explica aportes, retiros y la utilidad que se suma al capital.</span>
            </div>
            <div class="visual-detail" style="background:rgba(15,118,110,0.09); border-top:3px solid #0f766e;">
              <strong style="color:#0f766e; font-size:11.5px;">4. Flujos de Efectivo</strong>
              <span class="text-xs muted">Sección 7 · "La liquidez"</span>
              <span class="text-xs">Clasifica el efectivo en <strong>Operación, Inversión y Financiación</strong>.</span>
            </div>
          </div>
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">2</span> Cascada del Estado de Resultados (Sec. 5 y 29)</div>
          <div class="card-flush" style="box-shadow:none;">
            <div class="stmt-row"><span>Ingresos por Ventas</span><strong class="tabular">${fmtMoney(rev, c)}</strong></div>
            <div class="stmt-row"><span>(−) Costo de Ventas</span><span class="tabular">(${fmtMoney(cogs, c)})</span></div>
            <div class="stmt-row bold"><span>= Utilidad Bruta</span><span class="tabular">${fmtMoney(gross, c)}</span></div>
            <div class="stmt-row"><span>(−) Gastos Operativos (alquiler, sueldos, servicios)</span><span class="tabular">(${fmtMoney(opex, c)})</span></div>
            <div class="stmt-row bold"><span>= Utilidad antes de Impuestos (UAI)</span><span class="tabular">${fmtMoney(preTax, c)}</span></div>
            <div class="stmt-row"><span>(−) ${esc(incName)} (${incRate}% sobre UAI)</span><span class="tabular" style="color:var(--error);">(${fmtMoney(taxInc, c)})</span></div>
            <div class="stmt-row bold" style="color:var(--success);"><span>= UTILIDAD NETA DEL PERIODO</span><span class="tabular">${fmtMoney(net, c)}</span></div>
          </div>
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">3</span> El Puente Contable: Así Cuadran los Estados</div>
          <svg viewBox="0 0 340 132" width="100%" style="display:block;">
            <rect x="6" y="10" width="142" height="110" rx="12" fill="rgba(21,128,61,0.11)" stroke="#15803d" stroke-width="1.8"/>
            <text x="77" y="29" text-anchor="middle" font-size="9.5" font-weight="900" fill="#15803d">RESULTADOS (SEC. 5)</text>
            <rect x="16" y="38" width="122" height="32" rx="7" fill="var(--surface)"/>
            <text x="77" y="51" text-anchor="middle" font-size="8" fill="var(--text-muted)">${esc(incName)} (${incRate}%)</text>
            <text x="77" y="64" text-anchor="middle" font-size="10.2" font-weight="900" fill="#dc2626">${fmtMoney(taxInc, c)}</text>

            <rect x="16" y="78" width="122" height="32" rx="7" fill="var(--surface)"/>
            <text x="77" y="91" text-anchor="middle" font-size="8" fill="var(--text-muted)">Utilidad Neta</text>
            <text x="77" y="104" text-anchor="middle" font-size="10.5" font-weight="900" fill="#15803d">${fmtMoney(net, c)}</text>

            <path d="M150 54 L184 54" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="182,48 192,54 182,60" fill="#dc2626"/>

            <path d="M150 94 L184 94" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="182,88 192,94 182,100" fill="#2563eb"/>

            <rect x="194" y="10" width="140" height="110" rx="12" fill="rgba(37,99,235,0.11)" stroke="#2563eb" stroke-width="1.8"/>
            <text x="264" y="29" text-anchor="middle" font-size="9.2" font-weight="900" fill="#2563eb">SITUACIÓN (SEC. 4)</text>
            <rect x="204" y="38" width="120" height="32" rx="7" fill="var(--surface)"/>
            <text x="264" y="51" text-anchor="middle" font-size="8" fill="var(--text-muted)">Pasivo Corriente</text>
            <text x="264" y="64" text-anchor="middle" font-size="9.4" font-weight="800" fill="#b45309">+ Impuesto por Pagar</text>

            <rect x="204" y="78" width="120" height="32" rx="7" fill="var(--surface)"/>
            <text x="264" y="91" text-anchor="middle" font-size="8" fill="var(--text-muted)">Patrimonio</text>
            <text x="264" y="104" text-anchor="middle" font-size="9.6" font-weight="900" fill="#2563eb">+ Utilidad del Periodo</text>
          </svg>
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">4</span> Comprobación Final en Situación Financiera</div>
          <div class="info-case-box">
            <div class="info-case-head">
              <span>Resumen Conciliado NIIF PYMES</span>
              <span class="tag-badge" style="color:var(--success);">Cuadrado ✓</span>
            </div>
            <div class="info-case-body" style="padding:0;">
              <div class="stmt-row bold"><span>TOTAL ACTIVOS (Corriente + No Corriente)</span><span class="tabular" style="color:#0f766e;">${fmtMoney(totalAssets, c)}</span></div>
              <div class="stmt-row"><span>Pasivos Operativos + ${esc(incName)} por Pagar</span><strong class="tabular">${fmtMoney(totalLiab, c)}</strong></div>
              <div class="stmt-row"><span>Patrimonio (${fmtMoney(initialCap, c)} + Utilidad ${fmtMoney(net, c)})</span><strong class="tabular">${fmtMoney(totalEquity, c)}</strong></div>
              <div class="stmt-row bold" style="color:var(--success);"><span>TOTAL PASIVO + PATRIMONIO</span><span class="tabular">${fmtMoney(totalAssets, c)} ✓</span></div>
            </div>
          </div>
          ${renderMascotTip(
            profile,
            accent,
            'happy',
            'Del aprendizaje a la práctica real',
            `¡Estos mismos 4 Estados Financieros se generan automáticamente en <strong>ACCOUNTI Control</strong> con cada asiento que registres en tus negocios!`
          )}
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">5</span> Errores Típicos vs. Práctica Correcta</div>
          <div class="info-mistake-list">
            <div class="info-mistake-card">
              <span class="info-mistake-bad">✕ Calcular el ${esc(incName)} (${incRate}%) sobre las ventas totales (${fmtMoney(rev, c)}).</span>
              <span class="info-mistake-good">✓ El ${esc(incName)} se calcula sobre la <strong>Utilidad antes de Impuestos</strong> (${fmtMoney(preTax, c)}), solo si hubo ganancia.</span>
            </div>
            <div class="info-mistake-card">
              <span class="info-mistake-bad">✕ Pensar que la Utilidad Neta debe ser igual al dinero que tienes en el banco.</span>
              <span class="info-mistake-good">✓ Para entender el efectivo real se usa el <strong>Estado de Flujos de Efectivo (Sección 7)</strong>.</span>
            </div>
            <div class="info-mistake-card">
              <span class="info-mistake-bad">✕ Cerrar el Balance sin sumar la Utilidad Neta al Patrimonio (y ver que no cuadra).</span>
              <span class="info-mistake-good">✓ La Utilidad Neta y la provisión de ${esc(incName)} son el puente exacto que hace cuadrar el Balance.</span>
            </div>
          </div>
        </div>

        ${renderChecklistFooter(
          profile,
          accent,
          [
            'Conoces el propósito de los 4 Estados Financieros obligatorios bajo NIIF para PYMES (Sección 3.17).',
            `Calculas la cascada completa del Resultado Integral hasta la Utilidad Neta descontando el ${esc(incName)}.`,
            'Entiendes cómo la Utilidad Neta y los impuestos conectan Resultados con Situación Financiera.'
          ],
          `¡Gran dominio de Estados Financieros junto a ${esc(mascot.name)}!`
        )}
      </div>
    `
    };
  }

  // ==================== UNIDAD 5 ====================
  if (unitId === 'u5') {
    return {
      unitNumber: 5,
      title: 'Infografía · Nivel 5: Inventarios, Depreciación y Ajustes',
      subtitle: 'Secciones 13 y 17 NIIF PYMES · Costo de ventas, Línea Recta y gastos devengados',
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            5,
            'Ajustes de Cierre, Inventarios y PPE',
            'Cómo reflejar el costo real de la mercadería vendida, el desgaste de activos y los devengados.',
            ['Sec. 13 Inventarios', 'Sec. 17 PPE', 'Ajustes de Cierre'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Inventarios (Sección 13 NIIF PYMES)</div>
            <div class="grid-2">
              <div class="visual-detail" style="background:rgba(21,128,61,0.09); border-top:3px solid #15803d;">
                <strong style="color:#15803d; font-size:11.8px;">✓ PERMITIDOS</strong>
                <span class="text-xs"><strong>PEPS (FIFO)</strong>, <strong>Costo Promedio Ponderado</strong> e Identificación Específica.</span>
              </div>
              <div class="visual-detail" style="background:rgba(220,38,38,0.09); border-top:3px solid #dc2626;">
                <strong style="color:#dc2626; font-size:11.8px;">✕ PROHIBIDO</strong>
                <span class="text-xs"><strong>UEPS (LIFO)</strong> está expresamente prohibido por la Sección 13.18.</span>
              </div>
            </div>
            <div class="info-formula">
              <strong>Asiento de salida de bodega:</strong> Debe <em>Costo de Ventas</em> / Haber <em>Inventarios</em>.
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Depreciación en Línea Recta (Sección 17)</div>
            <div class="info-formula">
              <strong>Depreciación Anual</strong> = (Costo Histórico − Valor Residual) ÷ Vida Útil
            </div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Ejemplo · Maquinaria (${fmtMoney(12000, c)}, residual ${fmtMoney(2000, c)}, 5 años)</span>
                <span class="tabular" style="color:var(--primary);">${fmtMoney(2000, c)}/año</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Gasto por Depreciación (Resultados)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(2000, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Depreciación Acumulada (Reguladora Activo)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(2000, c)}</strong></div>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">3</span> Gastos Pagados por Anticipado (Devengo)</div>
            <div class="info-formula">
              Si pagas ${fmtMoney(3600, c)} por 12 meses de alquiler, al cierre de cada mes amortizas <strong>${fmtMoney(300, c)}</strong>:<br/>
              <strong>DEBE</strong> Gasto por Alquiler (${fmtMoney(300, c)}) / <strong>HABER</strong> Gastos Pagados por Anticipado (${fmtMoney(300, c)}).
            </div>
            ${renderMascotTip(
              profile,
              accent,
              'idle',
              'Clave de cierre mensual',
              'Los terrenos no se deprecian y nunca rebajes el costo histórico del activo directamente: usa siempre la cuenta <strong>Depreciación Acumulada</strong>.'
            )}
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              'Registras el Costo de Ventas contra Inventarios en cada venta de mercadería.',
              'Calculas y contabilizas depreciación en línea recta respetando el valor residual.',
              'Ajustas mes a mes los gastos pagados por anticipado para estados financieros fieles.'
            ],
            '¡Tu dominio de los ajustes de cierre ya tiene nivel profesional!'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 6 ====================
  if (unitId === 'u6') {
    return {
      unitNumber: 6,
      title: 'Infografía · Nivel 6: Cartera (Sec. 11) y Planilla (Sec. 28)',
      subtitle: 'Deterioro de Cuentas por Cobrar, Salarios Brutos, Retenciones y Cargas Patronales',
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            6,
            'Deterioro de Cartera y Planilla',
            'Control profesional de cuentas incobrables y costos laborales bajo NIIF para PYMES.',
            ['Sec. 11 Deterioro', 'Sec. 28 Beneficios', 'Nómina y Cargas'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Deterioro de Cuentas por Cobrar (Sec. 11.21)</div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Cartera ${fmtMoney(20000, c)} · Deterioro estimado 5%</span>
                <span class="tabular" style="color:var(--error);">${fmtMoney(1000, c)}</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Gasto por Deterioro de Cartera</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(1000, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Estimación para Incobrables (Correctora Activo)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(1000, c)}</strong></div>
                <div class="stmt-row bold"><span>Valor Neto en Balance (CxC − Estimación)</span><span class="tabular">${fmtMoney(19000, c)}</span></div>
              </div>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Anatomía de la Planilla Mensual (Sec. 28)</div>
            <div class="info-case-box">
              <div class="info-case-head">
                <span>Asiento de Nómina · Salario Bruto ${fmtMoney(8000, c)}</span>
                <span class="tabular" style="color:var(--success);">Cuadrado ✓</span>
              </div>
              <div class="info-case-body" style="padding:0;">
                <div class="stmt-row"><span>Gasto por Salarios (100% Bruto)</span><strong class="tabular" style="color:#0f766e;">DEBE ${fmtMoney(8000, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Retenciones Obreras por Pagar (Pasivo)</span><strong class="tabular" style="color:#b45309;">HABER ${fmtMoney(800, c)}</strong></div>
                <div class="stmt-row"><span>&nbsp;&nbsp;Efectivo y Bancos (Salario Neto transferido)</span><strong class="tabular" style="color:#2563eb;">HABER ${fmtMoney(7200, c)}</strong></div>
              </div>
            </div>
            <div class="info-formula">
              <strong>Cargas Patronales y Aguinaldo:</strong> Se devengan mes a mes contra <em>Pasivos Acumulados</em> (nunca solo cuando se desembolsan en diciembre).
            </div>
            ${renderMascotTip(
              profile,
              accent,
              'idle',
              'Error costoso a evitar',
              `Contabilizar solo el neto transferido (${fmtMoney(7200, c)}) oculta las obligaciones retenidas al trabajador y subestima el costo real de tu equipo.`
            )}
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              'Presentas las Cuentas por Cobrar netas de su Estimación para Incobrables.',
              'Registras la planilla por el salario bruto separando retenciones por pagar y neto bancario.',
              'Provisionas cargas patronales y beneficios a corto plazo cada mes bajo Sección 28.'
            ],
            '¡Excelente criterio técnico! Sigamos con Flujos de Efectivo y Provisiones en el Nivel 7.'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 7 ====================
  if (unitId === 'u7') {
    return {
      unitNumber: 7,
      title: 'Infografía · Nivel 7: Flujos, Patrimonio y Provisiones',
      subtitle: 'Secciones 6, 7 y 21 NIIF PYMES · Operación/Inversión/Financiación, Dividendos y Garantías',
      html: `
        <div class="infographic-poster">
          ${renderHeroBanner(
            profile,
            accent,
            7,
            'Flujos de Efectivo, Patrimonio y Provisiones',
            'Domina la liquidez real, los movimientos del patrimonio y el reconocimiento de provisiones.',
            ['Sec. 7 Flujos', 'Sec. 6 Patrimonio', 'Sec. 21 Provisiones'],
            'happy'
          )}

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">1</span> Los 3 Bloques del Flujo de Efectivo (Sección 7)</div>
            <div class="info-formula"><strong>1. Operación:</strong> Cobros a clientes, pagos a proveedores, salarios e impuestos del giro normal.</div>
            <div class="info-formula"><strong>2. Inversión:</strong> Compra o venta de maquinaria, equipo, vehículos o inversiones a largo plazo.</div>
            <div class="info-formula"><strong>3. Financiación:</strong> Préstamos bancarios recibidos/pagados, aportes de capital y pago de dividendos.</div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">2</span> Cambios en Patrimonio (Sec. 6) y Dividendos</div>
            <div class="info-formula">
              <strong>Patrimonio Final</strong> = Patrimonio Inicial + Aportes + Utilidad Neta − Dividendos Decretados
            </div>
            <div class="info-mistake-card">
              <span class="info-mistake-bad">✕ Registrar dividendos como gasto en el Estado de Resultados.</span>
              <span class="info-mistake-good">✓ Los dividendos rebajan <strong>Utilidades Retenidas</strong> (Patrimonio) contra Dividendos por Pagar.</span>
            </div>
          </div>

          <div class="info-block">
            <div class="info-block-title"><span class="info-block-num">3</span> Test de los 3 Criterios para Provisiones (Sec. 21)</div>
            <div class="info-formula">
              Solo reconoces una <strong>Provisión</strong> en el Balance si se cumplen los 3 requisitos: <strong>(1)</strong> Obligación presente por suceso pasado, <strong>(2)</strong> Salida probable (&gt;50%), y <strong>(3)</strong> Estimación fiable. Si falta alguno, solo se revela en Notas como <em>Pasivo Contingente</em>.
            </div>
            ${renderMascotTip(
              profile,
              accent,
              'happy',
              'Visión de director financiero',
              'Un negocio rentable en Resultados pero con Flujo de Operación negativo está en alerta roja de liquidez: revisa cobranza e inventarios.'
            )}
          </div>

          ${renderChecklistFooter(
            profile,
            accent,
            [
              'Clasificas correctamente cualquier entrada o salida de caja en Operación, Inversión o Financiación.',
              'Distingues distribución de dividendos (Patrimonio) de gastos operativos.',
              'Aplicas los 3 criterios de la Sección 21 para separar Provisiones de Pasivos Contingentes.'
            ],
            '¡Solo te queda la cima del Nivel 8: Impuesto Diferido y Ratios Financieros!'
          )}
        </div>
      `
    };
  }

  // ==================== UNIDAD 8 (EXPERTO) ====================
  const accProf = 10000;
  const nonDed = 2000;
  const taxBase = r2(accProf + nonDed);
  const currTax = r2((taxBase * incRate) / 100);
  const defLiab = r2((4000 * incRate) / 100);

  return {
    unitNumber: 8,
    title: 'Infografía · Nivel 8: Impuesto Diferido y Ratios Financieros',
    subtitle: `Sección 29 Avanzada (${incName} ${incRate}%) · Conciliación fiscal y diagnóstico experto`,
    html: `
      <div class="infographic-poster">
        ${renderHeroBanner(
          profile,
          accent,
          8,
          'Impuesto Diferido, Ratios y Cierre Maestro',
          'El nivel experto de la Contaduría Privada: conciliación fiscal NIIF y análisis gerencial.',
          ['Sec. 29 Avanzada', 'Impuesto Diferido', 'Ratios Financieros'],
          'celebrate'
        )}

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">1</span> Conciliación Fiscal: Contable vs. Imponible</div>
          <div class="info-case-box">
            <div class="info-case-head">
              <span>Cálculo de ${esc(incName)} Corriente (${incRate}%)</span>
              <span class="tabular" style="color:var(--error);">${fmtMoney(currTax, c)}</span>
            </div>
            <div class="info-case-body" style="padding:0;">
              <div class="stmt-row"><span>Utilidad Contable NIIF</span><strong class="tabular">${fmtMoney(accProf, c)}</strong></div>
              <div class="stmt-row"><span>(+) Gastos NO deducibles (diferencia permanente)</span><strong class="tabular">${fmtMoney(nonDed, c)}</strong></div>
              <div class="stmt-row bold"><span>= Renta Imponible Fiscal</span><span class="tabular">${fmtMoney(taxBase, c)}</span></div>
              <div class="stmt-row bold" style="color:var(--error);"><span>${esc(incName)} Corriente (${incRate}%)</span><span class="tabular">${fmtMoney(currTax, c)}</span></div>
            </div>
          </div>
          <div class="info-formula">
            <strong>Impuesto Diferido (Diferencias Temporarias):</strong> Si Valor Contable del Activo &gt; Base Fiscal (ej. +${fmtMoney(4000, c)}), nace un <strong>Pasivo por Impuesto Diferido</strong> de <strong>${fmtMoney(defLiab, c)}</strong>.
          </div>
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">2</span> Panel de Indicadores Financieros (Ratios)</div>
          <table class="info-matrix">
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Fórmula</th>
                <th>Qué evalúa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Razón Corriente</strong></td>
                <td>Act. Corr. ÷ Pas. Corr.</td>
                <td>Pago corto plazo</td>
              </tr>
              <tr>
                <td><strong>Prueba Ácida</strong></td>
                <td>(AC − Inv.) ÷ PC</td>
                <td>Liquidez inmediata</td>
              </tr>
              <tr>
                <td><strong>Margen Neto</strong></td>
                <td>Util. Neta ÷ Ventas</td>
                <td>Eficiencia final</td>
              </tr>
              <tr>
                <td><strong>ROE</strong></td>
                <td>Util. Neta ÷ Patrim.</td>
                <td>Retorno al dueño</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="info-block">
          <div class="info-block-title"><span class="info-block-num">3</span> Consejo Maestro de ${esc(mascot.name)}</div>
          ${renderMascotTip(
            profile,
            accent,
            'celebrate',
            'Listo para dirigir contabilidades reales',
            'Combina el registro impecable de asientos compuestos con lectura mensual de liquidez, margen y flujo de efectivo. ¡Aplica todo este estándar ahora en <strong>ACCOUNTI Control</strong>!'
          )}
        </div>

        ${renderChecklistFooter(
          profile,
          accent,
          [
            `Concilias la Utilidad Contable NIIF con la Renta Imponible del ${esc(incName)}.`,
            'Distingues diferencias permanentes de temporarias (Activo/Pasivo por Impuesto Diferido).',
            'Calculas e interpretas Razón Corriente, Prueba Ácida, Margen Neto y ROE.'
          ],
          `¡FELICIDADES! Completaste la Ruta Profesional Maestra junto a ${esc(mascot.name)} y Calcu.`
        )}
      </div>
    `
  };
}
