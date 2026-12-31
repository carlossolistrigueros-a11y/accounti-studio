import { esc, fmtMoney, r2 } from '../lib/storage.js';
import { getMascotInfo, renderMascotSVG } from '../lib/mascot.js';
import { getTaxCtx } from './curriculum.js';

/**
 * 4 original real-life accounting comic episodes.
 * Each episode has 4 mobile-friendly SVG comic panels + a clear NIIF takeaway.
 */
export function buildComics(profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);
  const mascot = getMascotInfo(profile.gender);
  const accent = profile.accentColor || '#0f766e';
  const saleBase = 100;
  const saleVat = r2((saleBase * vatRate) / 100);
  const saleTotal = r2(saleBase + saleVat);

  return [
    {
      id: 'comic-1',
      episode: 'Episodio 1',
      title: '¡Vendí todo, pero no tengo plata!',
      subtitle: 'Base de devengo vs. Efectivo en caja',
      tag: 'Unidad 1 y 2',
      xp: 15,
      moral: 'Vender al crédito SÍ genera un Ingreso hoy (Sección 2.36 NIIF PYMES), aunque el dinero todavía esté en "Cuentas por Cobrar" y no en la caja.',
      panels: [
        {
          caption: 'Viernes por la tarde en la cafetería escolar de Sofía...',
          sfx: '¡AGOTADO!',
          bg: '#ecfdf5',
          speaker: 'Sofía',
          bubble: `¡Vendí los 20 batidos del día por ${fmtMoney(200, c)}! Mis compañeros me pagan el lunes.`,
          art: `
            <rect x="16" y="76" width="288" height="36" rx="8" fill="#d1fae5" stroke="#0f766e" stroke-width="1.6"/>
            <circle cx="92" cy="54" r="18" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
            <path d="M74 52 C74 34 110 34 110 52 C102 44 82 44 74 52 Z" fill="#7c2d12"/>
            <circle cx="86" cy="54" r="2.2" fill="#1e293b"/><circle cx="98" cy="54" r="2.2" fill="#1e293b"/>
            <path d="M87 62 Q92 67 97 62" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
            <rect x="148" y="54" width="60" height="24" rx="6" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
            <text x="178" y="70" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">20 / 20</text>
            <rect x="226" y="50" width="58" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="255" y="68" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">FIADO</text>
          `
        },
        {
          caption: 'Sofía abre la caja registradora al cerrar...',
          sfx: '¡CRIC CRIC!',
          bg: '#fef2f2',
          speaker: 'Sofía',
          bubble: `¿¡CERO en la caja!? ¿Entonces hoy NO gané nada y perdí mi trabajo?!`,
          art: `
            <rect x="112" y="54" width="96" height="50" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
            <rect x="122" y="74" width="76" height="22" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
            <text x="160" y="89" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">${fmtMoney(0, c)}</text>
            <path d="M72 44 L84 54 M248 44 L236 54 M160 28 L160 44" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
            <text x="160" y="67" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">CAJA VACÍA</text>
          `
        },
        {
          caption: `${mascot.name} aparece saltando sobre el cuaderno contable.`,
          sfx: '¡PAUSA!',
          bg: '#eff6ff',
          speaker: mascot.name,
          bubble: `¡Tranquila! Sí tienes un INGRESO hoy (${fmtMoney(200, c)}). Ese dinero ahora vive en un Activo llamado Cuentas por Cobrar.`,
          useMascot: 'happy',
          art: `
            <rect x="148" y="34" width="150" height="72" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
            <text x="223" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">ASIENTO DE HOY</text>
            <text x="158" y="72" font-size="9.5" font-weight="700" fill="#0f766e">Debe: Ctas. x Cobrar ${fmtMoney(200, c)}</text>
            <text x="158" y="90" font-size="9.5" font-weight="700" fill="#1e293b">Haber: Ventas ${fmtMoney(200, c)}</text>
          `
        },
        {
          caption: 'El lunes siguiente, los clientes pagan sus batidos.',
          sfx: '¡CA-CHING!',
          bg: '#f0fdf4',
          speaker: 'Sofía',
          bubble: `¡Ahora entra a Efectivo y se cancela la Cuenta por Cobrar! Así nunca pierdo la pista de quién me debe.`,
          art: `
            <rect x="26" y="42" width="112" height="58" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
            <text x="82" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">EFECTIVO +</text>
            <text x="82" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">${fmtMoney(200, c)}</text>
            <path d="M148 71 L176 71" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <polygon points="174,64 186,71 174,78" fill="#15803d"/>
            <rect x="194" y="42" width="106" height="58" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="247" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="#64748b">CTAS. X COBRAR</text>
            <text x="247" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">${fmtMoney(0, c)} ✓</text>
          `
        }
      ]
    },
    {
      id: 'comic-2',
      episode: 'Episodio 2',
      title: `El misterio del ${vatName} que NO es mío`,
      subtitle: `Por qué el ${vatName} (${vatRate}%) cobrado es un Pasivo`,
      tag: 'Unidad 3',
      xp: 15,
      moral: `El ${vatName} que cobras en cada factura NO es parte de tu ganancia: eres un recaudador temporal y debes separarlo en "${vatName} por Pagar" (Pasivo Corriente).`,
      panels: [
        {
          caption: 'Mateo vende unos audífonos en su tienda online.',
          sfx: '¡VENTA!',
          bg: '#ecfdf5',
          speaker: 'Mateo',
          bubble: `¡Genial! El precio era ${fmtMoney(saleBase, c)} más ${vatName} (${vatRate}%), así que recibí ${fmtMoney(saleTotal, c)} en mi cuenta.`,
          art: `
            <rect x="26" y="34" width="126" height="72" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
            <text x="89" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">FACTURA #104</text>
            <text x="36" y="72" font-size="9.5" fill="#1e293b">Base: ${fmtMoney(saleBase, c)}</text>
            <text x="36" y="86" font-size="9.5" fill="#d97706">${esc(vatName)}: ${fmtMoney(saleVat, c)}</text>
            <text x="36" y="100" font-size="10" font-weight="800" fill="#0f766e">Total: ${fmtMoney(saleTotal, c)}</text>
            <circle cx="232" cy="68" r="26" fill="#d1fae5" stroke="#0f766e" stroke-width="2"/>
            <text x="232" y="73" text-anchor="middle" font-size="12" font-weight="900" fill="#0f766e">${fmtMoney(saleTotal, c)}</text>
          `
        },
        {
          caption: 'Mateo celebra y planea gastarse todo el dinero...',
          sfx: '¡PIZZA!',
          bg: '#fffbeb',
          speaker: 'Mateo',
          bubble: `¡Con estos ${fmtMoney(saleTotal, c)} completos voy a invitar a todos a comer pizza!`,
          art: `
            <polygon points="160,26 116,98 204,98" fill="#fde68a" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/>
            <circle cx="152" cy="64" r="6" fill="#dc2626"/><circle cx="172" cy="76" r="6" fill="#dc2626"/><circle cx="144" cy="84" r="5" fill="#dc2626"/>
            <text x="160" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">¿GASTAR EL ${esc(vatName)}?</text>
          `
        },
        {
          caption: `${mascot.name} detiene a Mateo justo a tiempo.`,
          sfx: '¡ALTO!',
          bg: '#fef2f2',
          speaker: mascot.name,
          bubble: `¡Espera! De esos ${fmtMoney(saleTotal, c)}, los ${fmtMoney(saleVat, c)} de ${vatName} NO son tuyos: son un PASIVO que le entregas al Estado.`,
          useMascot: 'encourage',
          art: `
            <rect x="138" y="32" width="160" height="34" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
            <text x="218" y="53" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">Tu venta: ${fmtMoney(saleBase, c)}</text>
            <rect x="138" y="72" width="160" height="34" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
            <text x="218" y="93" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">${esc(vatName)} por pagar: ${fmtMoney(saleVat, c)}</text>
          `
        },
        {
          caption: 'Mateo separa el impuesto en su contabilidad.',
          sfx: '¡SALVADO!',
          bg: '#f0fdf4',
          speaker: 'Mateo',
          bubble: `¡Qué alivio! Si no lo separaba, a fin de mes no habría tenido con qué declarar el ${vatName}.`,
          art: `
            <rect x="34" y="38" width="114" height="62" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
            <text x="91" y="62" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">MI NEGOCIO</text>
            <text x="91" y="84" text-anchor="middle" font-size="12" font-weight="900" fill="#0f766e">${fmtMoney(saleBase, c)}</text>
            <rect x="172" y="38" width="114" height="62" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
            <text x="229" y="62" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">APARTADO ${esc(vatName)}</text>
            <text x="229" y="84" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">${fmtMoney(saleVat, c)} ✓</text>
          `
        }
      ]
    },
    {
      id: 'comic-3',
      episode: 'Episodio 3',
      title: 'Compré un horno... ¿entonces perdí dinero?',
      subtitle: 'Comprar un Activo No Corriente ≠ Gasto del mes',
      tag: 'Unidad 1 y 2',
      xp: 15,
      moral: 'Comprar equipo que durará años (Propiedades, planta y equipo) NO es un gasto inmediato: solo transformaste Efectivo en un Activo No Corriente.',
      panels: [
        {
          caption: 'Doña Rosa compra un horno profesional para su panadería.',
          sfx: '¡NUEVO!',
          bg: '#eff6ff',
          speaker: 'Doña Rosa',
          bubble: `Pagué ${fmtMoney(2000, c)} en efectivo por este horno que me va a durar 8 años haciendo pan.`,
          art: `
            <rect x="96" y="30" width="128" height="76" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <rect x="112" y="48" width="96" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="122" cy="39" r="3" fill="#dc2626"/><circle cx="136" cy="39" r="3" fill="#0f766e"/>
            <text x="160" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">HORNO ${fmtMoney(2000, c)}</text>
          `
        },
        {
          caption: 'Al revisar su cuenta bancaria, Doña Rosa se asusta...',
          sfx: '¡OH NO!',
          bg: '#fef2f2',
          speaker: 'Doña Rosa',
          bubble: `¡Tengo ${fmtMoney(2000, c)} menos en el banco! ¿Eso significa que este mes tuve una pérdida terrible?`,
          art: `
            <rect x="64" y="34" width="192" height="68" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
            <text x="160" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">SALDO EN BANCO</text>
            <text x="160" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#dc2626">− ${fmtMoney(2000, c)}</text>
          `
        },
        {
          caption: `${mascot.name} le muestra la balanza contable.`,
          sfx: '¡AJÁ!',
          bg: '#ecfdf5',
          speaker: mascot.name,
          bubble: `¡Para nada! No perdiste riqueza: cambiaste un Activo (Efectivo) por otro Activo No Corriente (Equipo) del mismo valor.`,
          useMascot: 'happy',
          art: `
            <rect x="132" y="36" width="166" height="64" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
            <text x="215" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">EFECTO EN ACTIVOS</text>
            <text x="144" y="74" font-size="9.5" font-weight="700" fill="#15803d">+ Equipo (Horno): +${fmtMoney(2000, c)}</text>
            <text x="144" y="90" font-size="9.5" font-weight="700" fill="#dc2626">− Efectivo: −${fmtMoney(2000, c)}</text>
          `
        },
        {
          caption: 'Su Estado de Resultados sigue mostrando ganancias reales.',
          sfx: '¡EXACTO!',
          bg: '#f0fdf4',
          speaker: 'Doña Rosa',
          bubble: `¡Ahora entiendo! Mi panadería sigue valiendo lo mismo y el horno me ayudará a producir más pan durante años.`,
          art: `
            <rect x="36" y="38" width="248" height="60" rx="12" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
            <text x="160" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">ACTIVO NO CORRIENTE (Sección 17)</text>
            <text x="160" y="82" text-anchor="middle" font-size="10" fill="#475569">Propiedades, planta y equipo: ${fmtMoney(2000, c)} ✓</text>
          `
        }
      ]
    },
    {
      id: 'comic-4',
      episode: 'Episodio 4',
      title: 'La noche antes de pedir el préstamo',
      subtitle: 'Para qué sirven los Estados Financieros NIIF PYMES',
      tag: 'Unidad 4',
      xp: 15,
      moral: 'Los Estados Financieros bajo NIIF para PYMES hablan el idioma universal de bancos, socios e inversionistas: demuestran con números reales que tu PYME es confiable.',
      panels: [
        {
          caption: 'Sofía quiere abrir una segunda sucursal de su cafetería.',
          sfx: '¡CRECER!',
          bg: '#eff6ff',
          speaker: 'Sofía',
          bubble: `¡El negocio va súper bien! Iré al banco a solicitar financiamiento para abrir otro local.`,
          art: `
            <rect x="42" y="42" width="104" height="60" rx="10" fill="#d1fae5" stroke="#0f766e" stroke-width="1.8"/>
            <text x="94" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">LOCAL #1</text>
            <text x="160" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#2563eb">+</text>
            <rect x="176" y="42" width="104" height="60" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="228" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">LOCAL #2</text>
          `
        },
        {
          caption: 'En el banco, el analista revisa la solicitud.',
          sfx: '¡REQUISITO!',
          bg: '#fffbeb',
          speaker: 'Banco',
          bubble: `Nos encanta tu proyecto, Sofía. Para aprobarlo necesitamos tu Estado de Resultados (con ${incName} ${incRate}%) y tu Estado de Situación Financiera.`,
          art: `
            <rect x="52" y="34" width="216" height="68" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
            <text x="160" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">CHECKLIST DEL BANCO</text>
            <text x="72" y="74" font-size="9.5" fill="#1e293b">□ Estado de Resultados (Secc. 5)</text>
            <text x="72" y="90" font-size="9.5" fill="#1e293b">□ Situación Financiera (Secc. 4)</text>
          `
        },
        {
          caption: `Sofía y ${mascot.name} presentan sus reportes ordenados bajo NIIF para PYMES.`,
          sfx: '¡LISTO!',
          bg: '#ecfdf5',
          speaker: mascot.name,
          bubble: `Como llevamos cada asiento al día, todo cuadra perfecto: Total Activos = Pasivos + Patrimonio.`,
          useMascot: 'celebrate',
          art: `
            <rect x="136" y="32" width="162" height="72" rx="10" fill="#ffffff" stroke="${accent}" stroke-width="2"/>
            <text x="217" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="${accent}">ESTADOS NIIF PYMES</text>
            <text x="148" y="70" font-size="9.5" font-weight="700" fill="#15803d">✓ Utilidad Neta comprobada</text>
            <text x="148" y="88" font-size="9.5" font-weight="700" fill="#15803d">✓ Balance 100% cuadrado</text>
          `
        },
        {
          caption: 'Una semana después...',
          sfx: '¡APROBADO!',
          bg: '#f0fdf4',
          speaker: 'Sofía',
          bubble: `¡Crédito aprobado! La contabilidad no es solo llenar números: es la llave para hacer crecer cualquier emprendimiento.`,
          art: `
            <rect x="66" y="34" width="188" height="66" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>
            <text x="160" y="64" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">CRÉDITO APROBADO</text>
            <text x="160" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Contabilidad clara = Confianza ✓</text>
          `
        }
      ]
    }
  ];
}

export function renderComicPanelSVG(panel, profile) {
  const mascotSlot = panel.useMascot
    ? `<g transform="translate(18, 12)">${renderMascotSVG(profile.gender, profile.accentColor, panel.useMascot, 92).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`
    : '';
  return `
    <svg viewBox="0 0 320 120" width="100%" style="display:block; background:${panel.bg}; border-bottom:1.5px solid var(--border);" role="img" aria-label="${esc(panel.caption)}">
      ${panel.art}
      ${mascotSlot}
      <g transform="translate(238, 8)">
        <rect x="0" y="0" width="74" height="22" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
        <text x="37" y="14.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#854d0e">${esc(panel.sfx)}</text>
      </g>
    </svg>
  `;
}
