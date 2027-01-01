import { r2, esc, fmtMoney } from '../lib/storage.js';

/**
 * Builds the extended intermediate & advanced NIIF para PYMES units (Units 5 to 8)
 * with progressively increasing technical complexity:
 * - Unit 5 (Universitario + Profesional): Inventarios (Sec. 13), PPE y Depreciación (Sec. 17) y Ajustes de Cierre
 * - Unit 6 (Profesional): Deterioro de Cartera (Sec. 11) y Planilla / Cargas Sociales
 * - Unit 7 (Profesional): Flujos de Efectivo (Sec. 7), Cambios en Patrimonio (Sec. 6) y Provisiones (Sec. 21)
 * - Unit 8 (Profesional): Impuesto Diferido (Sec. 29), Razones Financieras y Cierre Fiscal Integral
 */
export function buildExtendedUnits(ctx) {
  const { c, vatName, vatRate, incName, incRate } = ctx;

  // Unit 5 numbers
  const eqCost = 12000;
  const eqSalvage = 2000;
  const eqLife = 5;
  const annualDep = r2((eqCost - eqSalvage) / eqLife); // 2000
  const prepaidTotal = 3600;
  const prepaidMonths = 12;
  const monthlyRent = r2(prepaidTotal / prepaidMonths); // 300

  // Unit 6 numbers
  const arBalance = 20000;
  const badDebtPct = 5;
  const badDebtExp = r2((arBalance * badDebtPct) / 100); // 1000
  const grossPayroll = 8000;
  const empWithhold = 800; // 10%
  const netPayroll = r2(grossPayroll - empWithhold); // 7200
  const employerCharges = 2000; // 25%

  // Unit 7 numbers
  const opCashIn = 18500;
  const opCashOut = 11200;
  const netOpCash = r2(opCashIn - opCashOut); // 7300
  const capexOut = 4500;
  const loanIn = 3000;
  const netCashChange = r2(netOpCash - capexOut + loanIn); // 5800
  const warrantyProvision = 1500;

  // Unit 8 numbers
  const accountingProfit = 10000;
  const nonDeductible = 2000;
  const taxableProfit = r2(accountingProfit + nonDeductible); // 12000
  const currentTax = r2((taxableProfit * incRate) / 100);
  const tempDiff = 4000;
  const deferredTaxLiab = r2((tempDiff * incRate) / 100);

  return [
    // ==================== NIVEL 5 ====================
    {
      id: 'u5',
      number: 5,
      title: 'Ajustes de Cierre, Inventarios y Depreciación',
      subtitle: 'Secciones 13 y 17 NIIF PYMES · Costo de ventas, PPE y devengados',
      badge: 'Intermedio · Sec. 13 y 17',
      lessons: [
        {
          id: 'u5-l1',
          title: 'Inventarios y Costo de Ventas (Sec. 13)',
          duration: '5 min',
          xp: 65,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 13',
              title: 'Del Inventario al Costo de Ventas',
              body: 'Bajo NIIF para PYMES (Sección 13), los inventarios se miden al <strong>menor entre el costo y el precio de venta estimado menos costos de terminación y venta</strong>. Cuando vendes mercadería, debes registrar tanto el ingreso como la salida del inventario contra <strong>Costo de Ventas</strong>.',
              bullets: [
                'Fórmulas permitidas: <strong>PEPS (FIFO)</strong> o <strong>Costo Promedio Ponderado</strong>.',
                '<strong>UEPS (LIFO) está prohibido</strong> bajo NIIF para PYMES (Sección 13.18).',
                'Sin el asiento de Costo de Ventas, tu inventario queda inflado y tu utilidad es irreal.'
              ],
              tip: 'Cada venta de mercadería en sistema perpetuo genera dos registros: la venta (con impuesto) y el costo de la mercadería entregada.'
            },
            {
              type: 'mcq',
              prompt: 'Según la Sección 13.18 de NIIF para PYMES, ¿qué método de valuación de inventarios NO está permitido?',
              options: [
                'UEPS (Último en Entrar, Primero en Salir / LIFO)',
                'PEPS (Primero en Entrar, Primero en Salir / FIFO)',
                'Costo Promedio Ponderado',
                'Identificación específica para bienes únicos'
              ],
              correctIndex: 0,
              explanation: 'La Sección 13.18 prohíbe expresamente el método UEPS (LIFO). Solo permite identificación específica, PEPS (FIFO) o Promedio Ponderado.'
            },
            {
              type: 'journal',
              prompt: `Una distribuidora vende mercadería cuyo costo en bodega era de ${fmtMoney(2400, c)}. Registra el asiento del Costo de Ventas:`,
              hint: `El Costo de Ventas (Gasto/Costo) aumenta en el Debe y los Inventarios (Activo) disminuyen en el Haber por ${fmtMoney(2400, c)}.`,
              accounts: ['Costo de Ventas', 'Inventarios', 'Ingresos por Ventas', 'Efectivo y Bancos'],
              amountChips: [2400, 1200, 3600],
              expected: [
                { account: 'Costo de Ventas', side: 'debe', amount: 2400 },
                { account: 'Inventarios', side: 'haber', amount: 2400 }
              ],
              explanation: `Al entregar la mercadería, Costo de Ventas sube en el Debe (${fmtMoney(2400, c)}) e Inventarios baja en el Haber (${fmtMoney(2400, c)}).`
            }
          ]
        },
        {
          id: 'u5-l2',
          title: 'Propiedades, Planta y Equipo: Depreciación',
          duration: '6 min',
          xp: 75,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 17',
              title: 'Desgaste sistemático de activos no corrientes',
              body: 'La <strong>depreciación</strong> distribuye el importe depreciable de un activo (Costo − Valor Residual) a lo largo de su vida útil estimada. No implica salida de efectivo hoy, pero reconoce el gasto real de usar el activo.',
              bullets: [
                `Fórmula Línea Recta: <strong>(Costo − Valor Residual) ÷ Vida Útil</strong>.`,
                'Se carga a <strong>Gasto por Depreciación</strong> (Debe) y se abona a <strong>Depreciación Acumulada</strong> (cuenta reguladora del Activo en el Haber).',
                'Los terrenos generalmente tienen vida útil ilimitada y <strong>no se deprecian</strong>.'
              ],
              tip: 'Valor en Libros = Costo Histórico − Depreciación Acumulada.'
            },
            {
              type: 'equation',
              prompt: `Se compra maquinaria en ${fmtMoney(eqCost, c)}, con valor residual de ${fmtMoney(eqSalvage, c)} y vida útil de ${eqLife} años. ¿Cuál es la depreciación anual en línea recta?`,
              equation: { activo: eqCost, pasivo: eqSalvage, patrimonio: null },
              answer: annualDep,
              choices: [annualDep, 2400, 10000, 1500],
              explanation: `Importe depreciable = ${fmtMoney(eqCost, c)} − ${fmtMoney(eqSalvage, c)} = ${fmtMoney(eqCost - eqSalvage, c)}. Dividido entre ${eqLife} años = ${fmtMoney(annualDep, c)} por año.`
            },
            {
              type: 'journal',
              prompt: `Registra el asiento de ajuste anual de depreciación por ${fmtMoney(annualDep, c)}:`,
              hint: `Debe: Gasto por Depreciación (${fmtMoney(annualDep, c)}). Haber: Depreciación Acumulada (${fmtMoney(annualDep, c)}).`,
              accounts: ['Gasto por Depreciación', 'Depreciación Acumulada', 'Propiedades, Planta y Equipo', 'Efectivo y Bancos'],
              amountChips: [annualDep, eqCost, eqSalvage],
              expected: [
                { account: 'Gasto por Depreciación', side: 'debe', amount: annualDep },
                { account: 'Depreciación Acumulada', side: 'haber', amount: annualDep }
              ],
              explanation: `Nunca disminuyas directamente el costo histórico del activo: abona a Depreciación Acumulada (${fmtMoney(annualDep, c)}) contra Gasto por Depreciación.`
            }
          ]
        },
        {
          id: 'u5-l3',
          title: 'Gastos Anticipados y Ajustes Devengados',
          duration: '5 min',
          xp: 75,
          steps: [
            {
              type: 'concept',
              tag: 'Cierre Mensual · Devengo',
              title: 'Consumiendo pagos anticipados mes a mes',
              body: `Si pagas un seguro o alquiler por todo el año (${fmtMoney(prepaidTotal, c)}), al inicio es un <strong>Activo Corriente</strong> (Gasto Pagado por Anticipado). Cada mes que transcurre, debes trasladar 1/${prepaidMonths} a <strong>Gasto del periodo</strong>.`,
              bullets: [
                `Al pagar el año: Debe <em>Gastos Pagados por Anticipado</em> / Haber <em>Bancos</em>.`,
                `Al cerrar cada mes: Debe <em>Gasto por Alquiler</em> (${fmtMoney(monthlyRent, c)}) / Haber <em>Gastos Pagados por Anticipado</em> (${fmtMoney(monthlyRent, c)}).`
              ],
              tip: 'Sin ajustes de cierre, los activos quedan sobrevaluados y los gastos subestimados.'
            },
            {
              type: 'journal',
              prompt: `La PYME pagó ${fmtMoney(prepaidTotal, c)} por ${prepaidMonths} meses de alquiler adelantado. Al finalizar el primer mes, registra el ajuste devengado:`,
              hint: `Un mes equivale a ${fmtMoney(prepaidTotal, c)} ÷ ${prepaidMonths} = ${fmtMoney(monthlyRent, c)}. Carga Gasto por Alquiler y abona Gastos Pagados por Anticipado.`,
              accounts: ['Gasto por Alquiler', 'Gastos Pagados por Anticipado', 'Efectivo y Bancos', 'Cuentas por Pagar'],
              amountChips: [monthlyRent, prepaidTotal, 600],
              expected: [
                { account: 'Gasto por Alquiler', side: 'debe', amount: monthlyRent },
                { account: 'Gastos Pagados por Anticipado', side: 'haber', amount: monthlyRent }
              ],
              explanation: `Al consumirse 1 mes, el activo prepagado baja en ${fmtMoney(monthlyRent, c)} y se reconoce el Gasto por Alquiler correspondiente al periodo.`
            }
          ]
        }
      ]
    },

    // ==================== NIVEL 6 ====================
    {
      id: 'u6',
      number: 6,
      title: 'Deterioro de Cartera y Planilla',
      subtitle: 'Sección 11 (CxC e Incobrables) y Sección 28 (Beneficios a Empleados)',
      badge: 'Avanzado · Sec. 11 y 28',
      lessons: [
        {
          id: 'u6-l1',
          title: 'Deterioro de Cuentas por Cobrar (Sec. 11)',
          duration: '6 min',
          xp: 85,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 11.21',
              title: 'Estimación por deterioro (Incobrables)',
              body: 'Al cierre de cada periodo, la gerencia evalúa si existe evidencia objetiva de deterioro en las <strong>Cuentas por Cobrar</strong>. Si se estima que parte de la cartera no se recuperará, debe reconocerse una pérdida por deterioro.',
              bullets: [
                'Se carga <strong>Gasto por Deterioro de Cartera</strong> (Debe) y se abona <strong>Estimación para Incobrables</strong> (cuenta correctora de Activo en el Haber).',
                'En el Estado de Situación Financiera las CxC se presentan <strong>netas</strong> de su estimación.'
              ],
              tip: 'El deterioro refleja el principio de prudencia: no sobrevalorar activos por cobrar dudosos.'
            },
            {
              type: 'journal',
              prompt: `Cartera de clientes: ${fmtMoney(arBalance, c)}. Se estima un deterioro del ${badDebtPct}% (${fmtMoney(badDebtExp, c)}). Registra el asiento de ajuste:`,
              hint: `Debe: Gasto por Deterioro de Cartera (${fmtMoney(badDebtExp, c)}). Haber: Estimación para Incobrables (${fmtMoney(badDebtExp, c)}).`,
              accounts: ['Gasto por Deterioro de Cartera', 'Estimación para Incobrables', 'Cuentas por Cobrar', 'Ingresos por Ventas'],
              amountChips: [badDebtExp, arBalance, 500],
              expected: [
                { account: 'Gasto por Deterioro de Cartera', side: 'debe', amount: badDebtExp },
                { account: 'Estimación para Incobrables', side: 'haber', amount: badDebtExp }
              ],
              explanation: `La pérdida por deterioro (${fmtMoney(badDebtExp, c)}) se reconoce en resultados y reduce el valor neto en libros de las Cuentas por Cobrar a ${fmtMoney(arBalance - badDebtExp, c)}.`
            }
          ]
        },
        {
          id: 'u6-l2',
          title: 'Asiento de Planilla y Retenciones (Sec. 28)',
          duration: '6 min',
          xp: 90,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 28',
              title: 'Salarios brutos, retenciones y salario neto',
              body: 'Al contabilizar la planilla (nómina), el <strong>Gasto por Salarios</strong> siempre se registra por el <strong>monto bruto</strong>. Las deducciones retenidas al trabajador (seguro social, retenciones de ley) son un <strong>Pasivo Corriente</strong> hasta enterarlas a la institución correspondiente.',
              bullets: [
                `Ejemplo: Salario Bruto ${fmtMoney(grossPayroll, c)} = Retenciones por Pagar ${fmtMoney(empWithhold, c)} + Neto a Pagar / Bancos ${fmtMoney(netPayroll, c)}.`,
                'Las cuotas patronales son un gasto adicional de la empresa (Pasivo Corriente hasta su pago).'
              ],
              tip: 'Nunca registres solo el monto neto transferido como gasto salarial: subestimarías el costo real de personal.'
            },
            {
              type: 'journal',
              prompt: `Planilla mensual: Salarios Brutos ${fmtMoney(grossPayroll, c)}, Retenciones obreras por pagar ${fmtMoney(empWithhold, c)} y el saldo neto (${fmtMoney(netPayroll, c)}) se transfiere de Bancos. Registra el asiento:`,
              hint: `Debe: Gasto por Salarios (${fmtMoney(grossPayroll, c)}). Haber: Retenciones por Pagar (${fmtMoney(empWithhold, c)}) y Efectivo y Bancos (${fmtMoney(netPayroll, c)}).`,
              accounts: ['Gasto por Salarios', 'Retenciones por Pagar', 'Efectivo y Bancos', 'Cargas Patronales por Pagar'],
              amountChips: [grossPayroll, empWithhold, netPayroll],
              expected: [
                { account: 'Gasto por Salarios', side: 'debe', amount: grossPayroll },
                { account: 'Retenciones por Pagar', side: 'haber', amount: empWithhold },
                { account: 'Efectivo y Bancos', side: 'haber', amount: netPayroll }
              ],
              explanation: `El gasto salarial bruto (${fmtMoney(grossPayroll, c)}) cuadra exactamente con la retención retenida como pasivo (${fmtMoney(empWithhold, c)}) más la salida de bancos (${fmtMoney(netPayroll, c)}).`
            }
          ]
        },
        {
          id: 'u6-l3',
          title: 'Cargas Patronales y Provisiones Laborales',
          duration: '5 min',
          xp: 90,
          steps: [
            {
              type: 'concept',
              tag: 'Beneficios a Corto Plazo · Sec. 28',
              title: 'Devengando cargas patronales y aguinaldo',
              body: 'Además del salario, la empresa incurre cada mes en cargas sociales patronales, vacaciones y aguinaldo (décimo tercer mes). Según la Sección 28, deben provisionarse <strong>mes a mes conforme el trabajador presta el servicio</strong>, no hasta diciembre.',
              bullets: [
                'Cargas patronales: Debe <em>Gasto por Cargas Sociales</em> / Haber <em>Cargas Patronales por Pagar</em>.',
                'Aguinaldo proporcional (1/12 mensual): evita que diciembre absorba un gasto distorsionado de todo el año.'
              ],
              tip: 'Provisionar mensualmente te da márgenes reales cada mes y evita sorpresas de caja a fin de año.'
            },
            {
              type: 'journal',
              prompt: `Registra las cargas sociales patronales devengadas del mes por ${fmtMoney(employerCharges, c)} (a pagar el próximo mes):`,
              hint: `Debe: Gasto por Cargas Sociales (${fmtMoney(employerCharges, c)}). Haber: Cargas Patronales por Pagar (${fmtMoney(employerCharges, c)}).`,
              accounts: ['Gasto por Cargas Sociales', 'Cargas Patronales por Pagar', 'Efectivo y Bancos', 'Gasto por Salarios'],
              amountChips: [employerCharges, grossPayroll, empWithhold],
              expected: [
                { account: 'Gasto por Cargas Sociales', side: 'debe', amount: employerCharges },
                { account: 'Cargas Patronales por Pagar', side: 'haber', amount: employerCharges }
              ],
              explanation: `Las cargas patronales (${fmtMoney(employerCharges, c)}) son gasto del mes en que se trabajó y quedan como Pasivo Corriente hasta su pago.`
            }
          ]
        }
      ]
    },

    // ==================== NIVEL 7 ====================
    {
      id: 'u7',
      number: 7,
      title: 'Flujos de Efectivo, Patrimonio y Provisiones',
      subtitle: 'Secciones 6, 7 y 21 NIIF PYMES · Liquidez real, dividendos y contingencias',
      badge: 'Avanzado · Sec. 6, 7 y 21',
      lessons: [
        {
          id: 'u7-l1',
          title: 'Estado de Flujos de Efectivo (Sección 7)',
          duration: '6 min',
          xp: 95,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 7',
              title: 'Las 3 Actividades del Flujo de Efectivo',
              body: 'El <strong>Estado de Flujos de Efectivo</strong> explica de dónde provino y en qué se usó el efectivo durante el periodo, clasificado obligatoriamente en 3 bloques:',
              bullets: [
                '<strong>Operación:</strong> Cobros de clientes, pagos a proveedores, salarios, impuestos.',
                '<strong>Inversión:</strong> Compra o venta de Propiedades, Planta y Equipo (PPE) o inversiones a largo plazo.',
                '<strong>Financiación:</strong> Préstamos bancarios recibidos/amortizados, aportes de socios y pago de dividendos.'
              ],
              tip: 'Una PYME puede mostrar utilidad en Resultados y quedarse sin efectivo si sus clientes no le pagan a tiempo.'
            },
            {
              type: 'classify',
              prompt: 'Clasifica cada movimiento de efectivo en su sección correcta del Estado de Flujos de Efectivo (Sección 7):',
              categories: ['Operación', 'Inversión', 'Financiación'],
              items: [
                { label: 'Cobro de facturas a clientes', category: 'Operación' },
                { label: 'Compra de camión repartidor de contado', category: 'Inversión' },
                { label: 'Desembolso de préstamo bancario a 5 años', category: 'Financiación' },
                { label: 'Pago de planilla mensual a empleados', category: 'Operación' }
              ],
              explanation: 'Cobros a clientes y planilla son Operación; compra de equipo/camión es Inversión; préstamos bancarios son Financiación.'
            },
            {
              type: 'statement',
              prompt: 'Calcula el Incremento Neto de Efectivo del periodo en este Estado de Flujos:',
              statementTitle: 'Estado de Flujos de Efectivo (Sección 7)',
              rows: [
                { label: 'Flujo neto de Actividades de Operación', value: netOpCash, kind: 'normal' },
                { label: 'Flujo neto de Actividades de Inversión (compra equipo)', value: -capexOut, kind: 'normal' },
                { label: 'Flujo neto de Actividades de Financiación (préstamo)', value: loanIn, kind: 'normal' },
                { label: 'INCREMENTO NETO DE EFECTIVO', value: null, kind: 'missing-total' }
              ],
              question: '¿Cuál es el Incremento Neto de Efectivo del periodo?',
              options: [
                { label: fmtMoney(netCashChange, c), correct: true },
                { label: fmtMoney(r2(netOpCash + capexOut + loanIn), c), correct: false },
                { label: fmtMoney(r2(netOpCash - capexOut), c), correct: false }
              ],
              explanation: `${fmtMoney(netOpCash, c)} − ${fmtMoney(capexOut, c)} + ${fmtMoney(loanIn, c)} = ${fmtMoney(netCashChange, c)}.`
            }
          ]
        },
        {
          id: 'u7-l2',
          title: 'Cambios en Patrimonio y Dividendos (Sec. 6)',
          duration: '5 min',
          xp: 95,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 6',
              title: 'Movimientos del Capital y Utilidades Retenidas',
              body: 'El <strong>Estado de Cambios en el Patrimonio</strong> concilia el saldo inicial y final de cada componente patrimonial: Capital Social, Reservas y Utilidades Acumuladas.',
              bullets: [
                'Los <strong>dividendos decretados</strong> NO son un gasto en el Estado de Resultados: disminuyen directamente las <strong>Utilidades Retenidas</strong> (Patrimonio).',
                'Al decretarlos nace un pasivo (Dividendos por Pagar) hasta su desembolso.'
              ],
              tip: 'Confundir dividendos con gastos distorsiona la rentabilidad operativa y la base del Impuesto sobre la Renta.'
            },
            {
              type: 'mcq',
              prompt: 'La asamblea de socios decreta dividendos por ' + fmtMoney(3000, c) + ' a pagar el próximo mes. ¿Cómo impacta los Estados Financieros?',
              options: [
                'Disminuye Utilidades Retenidas (Patrimonio) y aumenta Dividendos por Pagar (Pasivo Corriente)',
                'Se registra como Gasto Operativo en el Estado de Resultados',
                'Aumenta el Capital Social y el Efectivo',
                'No se registra hasta el día del pago bancario'
              ],
              correctIndex: 0,
              explanation: 'Los dividendos son una distribución de ganancias acumuladas (Patrimonio), nunca un gasto. Al decretarse nace la obligación en Pasivo Corriente.'
            }
          ]
        },
        {
          id: 'u7-l3',
          title: 'Provisiones vs. Pasivos Contingentes (Sec. 21)',
          duration: '6 min',
          xp: 100,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 21',
              title: '¿Cuándo reconocer una Provisión en el Balance?',
              body: 'Una <strong>Provisión</strong> es un pasivo de cuantía o vencimiento incierto. Solo se reconoce en el Estado de Situación Financiera si cumple <strong>3 requisitos simultáneos</strong>:',
              bullets: [
                '1. Existe una <strong>obligación presente</strong> derivada de un suceso pasado (ej. garantías otorgadas al vender).',
                '2. Es <strong>probable (>50%)</strong> que haya salida de recursos.',
                '3. Puede hacerse una <strong>estimación fiable</strong> del importe. Si no se cumplen, es un <em>Pasivo Contingente</em> y solo se revela en Notas.'
              ],
              tip: 'Ejemplo clásico de provisión: garantías de 1 año en equipos vendidos.'
            },
            {
              type: 'journal',
              prompt: `Con base en historial estadístico confiable, la PYME estima garantías probables sobre ventas del año por ${fmtMoney(warrantyProvision, c)}. Registra la provisión:`,
              hint: `Debe: Gasto por Garantías (${fmtMoney(warrantyProvision, c)}). Haber: Provisión por Garantías (${fmtMoney(warrantyProvision, c)}).`,
              accounts: ['Gasto por Garantías', 'Provisión por Garantías', 'Efectivo y Bancos', 'Utilidades Retenidas'],
              amountChips: [warrantyProvision, 3000, 750],
              expected: [
                { account: 'Gasto por Garantías', side: 'debe', amount: warrantyProvision },
                { account: 'Provisión por Garantías', side: 'haber', amount: warrantyProvision }
              ],
              explanation: `Al cumplirse los 3 criterios de la Sección 21, se reconoce Gasto por Garantías en el Debe y Provisión por Garantías (Pasivo) en el Haber por ${fmtMoney(warrantyProvision, c)}.`
            }
          ]
        }
      ]
    },

    // ==================== NIVEL 8 ====================
    {
      id: 'u8',
      number: 8,
      title: 'Impuesto Diferido, Ratios y Cierre Maestro',
      subtitle: 'Sección 29 Avanzada · Conciliación fiscal, análisis financiero y reto experto',
      badge: 'Experto · NIIF Maestro',
      lessons: [
        {
          id: 'u8-l1',
          title: `Conciliación Fiscal e ${incName} Diferido`,
          duration: '7 min',
          xp: 110,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 29 Avanzada',
              title: 'Utilidad Contable vs. Renta Imponible',
              body: `En la práctica profesional, la utilidad contable bajo NIIF rara vez coincide con la base fiscal del ${esc(incName)}:`,
              bullets: [
                '<strong>Diferencias permanentes:</strong> Gastos no deducibles (ej. multas fiscales) aumentan el impuesto corriente pero NO generan impuesto diferido.',
                '<strong>Diferencias temporarias:</strong> Diferencias entre base contable y base fiscal de un activo/pasivo que se revertirán en el futuro (ej. depreciación acelerada fiscal vs. línea recta NIIF) generan <strong>Activo o Pasivo por Impuesto Diferido</strong>.'
              ],
              tip: 'Gasto Total por Impuesto = Impuesto Corriente +/− Variación de Impuesto Diferido.'
            },
            {
              type: 'mcq',
              prompt: `Utilidad Contable: ${fmtMoney(accountingProfit, c)}. Existen multas fiscales NO deducibles por ${fmtMoney(nonDeductible, c)}. Si la tasa de ${incName} es ${incRate}%, ¿cuál es el ${incName} Corriente a pagar?`,
              options: [
                fmtMoney(currentTax, c),
                fmtMoney(r2((accountingProfit * incRate) / 100), c),
                fmtMoney(r2(((accountingProfit - nonDeductible) * incRate) / 100), c),
                fmtMoney(nonDeductible, c)
              ],
              correctIndex: 0,
              explanation: `Renta Imponible = ${fmtMoney(accountingProfit, c)} + ${fmtMoney(nonDeductible, c)} (gasto no deducible) = ${fmtMoney(taxableProfit, c)}. Al ${incRate}% = ${fmtMoney(currentTax, c)}.`
            },
            {
              type: 'mcq',
              prompt: `Por depreciación fiscal acelerada, el valor contable de una máquina supera su base fiscal en ${fmtMoney(tempDiff, c)} (diferencia temporaria imponible). Con tasa de ${incRate}%, ¿qué se reconoce bajo Sección 29?`,
              options: [
                `Un Pasivo por Impuesto Diferido de ${fmtMoney(deferredTaxLiab, c)}`,
                `Un Activo por Impuesto Diferido de ${fmtMoney(deferredTaxLiab, c)}`,
                'No se reconoce nada porque el impuesto aún no se paga',
                `Un ingreso extraordinario de ${fmtMoney(tempDiff, c)}`
              ],
              correctIndex: 0,
              explanation: `Cuando el valor en libros del activo supera su base fiscal, pagarás más impuestos en el futuro: nace un Pasivo por Impuesto Diferido = ${fmtMoney(tempDiff, c)} × ${incRate}% = ${fmtMoney(deferredTaxLiab, c)}.`
            }
          ]
        },
        {
          id: 'u8-l2',
          title: 'Análisis e Indicadores Financieros (Ratios)',
          duration: '6 min',
          xp: 115,
          steps: [
            {
              type: 'concept',
              tag: 'Diagnóstico Financiero PYME',
              title: 'Leyendo la salud financiera con indicadores clave',
              body: 'El contador profesional no solo emite estados financieros: los <strong>interpreta</strong> para asesorar a la gerencia.',
              bullets: [
                '<strong>Razón Corriente:</strong> Activo Corriente ÷ Pasivo Corriente (mide capacidad de pago a corto plazo; ideal ≥ 1,2–1,5x).',
                '<strong>Prueba Ácida:</strong> (Activo Corriente − Inventarios) ÷ Pasivo Corriente (liquidez inmediata sin vender bodega).',
                '<strong>Margen Neto:</strong> (Utilidad Neta ÷ Ventas) × 100 · <strong>ROE:</strong> (Utilidad Neta ÷ Patrimonio) × 100.'
              ],
              tip: 'Un margen neto alto con razón corriente menor a 1,0 alerta riesgo de iliquidez inmediata.'
            },
            {
              type: 'mcq',
              prompt: `Una PYME presenta Activo Corriente ${fmtMoney(18000, c)} (incluye Inventarios por ${fmtMoney(6000, c)}) y Pasivo Corriente ${fmtMoney(10000, c)}. ¿Cuál es su Prueba Ácida?`,
              options: [
                '1,20 veces (liquidez inmediata saludable)',
                '1,80 veces',
                '0,60 veces',
                '2,40 veces'
              ],
              correctIndex: 0,
              explanation: `Prueba Ácida = (${fmtMoney(18000, c)} − ${fmtMoney(6000, c)}) ÷ ${fmtMoney(10000, c)} = ${fmtMoney(12000, c)} ÷ ${fmtMoney(10000, c)} = 1,20 veces.`
            },
            {
              type: 'mcq',
              prompt: `Si una empresa genera Utilidad Neta de ${fmtMoney(9000, c)} sobre un Patrimonio de ${fmtMoney(45000, c)}, ¿cuál es su rentabilidad sobre patrimonio (ROE)?`,
              options: ['20,00%', '5,00%', '25,00%', '15,00%'],
              correctIndex: 0,
              explanation: `ROE = (${fmtMoney(9000, c)} ÷ ${fmtMoney(45000, c)}) × 100 = 20,00%. Cada ${fmtMoney(100, c)} de capital propio generó ${fmtMoney(20, c)} de utilidad neta.`
            }
          ]
        },
        {
          id: 'u8-l3',
          title: 'Caso Maestro: Cierre Integral NIIF PYMES',
          duration: '7 min',
          xp: 140,
          steps: [
            {
              type: 'concept',
              tag: 'Examen Final Profesional · NIIF PYMES',
              title: 'Integración total de la Contaduría Privada',
              body: 'En este reto maestro aplicarás registro compuesto con impuestos, análisis de impacto cruzado en los 4 estados financieros y validación final de cierre bajo NIIF para PYMES.',
              bullets: [
                'Asiento compuesto con venta mixta (contado + crédito) + impuesto de valor agregado.',
                'Verificación del efecto simultáneo en Situación Financiera, Resultados y Flujos de Efectivo.'
              ],
              tip: '¡Al superar este nivel completas la Ruta Profesional Maestra de ACCOUNTI Studio!'
            },
            {
              type: 'journal',
              prompt: (() => {
                const b = 5000;
                const tx = r2((b * vatRate) / 100);
                const tot = r2(b + tx);
                const halfCash = r2(tot / 2);
                const halfAr = r2(tot - halfCash);
                return `Consultoría factura ${fmtMoney(b, c)} más ${vatName} (${vatRate}% = ${fmtMoney(tx, c)}; Total ${fmtMoney(tot, c)}). El cliente transfiere ${fmtMoney(halfCash, c)} hoy y queda debiendo ${fmtMoney(halfAr, c)} a 30 días. Registra el asiento compuesto:`;
              })(),
              hint: (() => {
                const b = 5000;
                const tx = r2((b * vatRate) / 100);
                const tot = r2(b + tx);
                const halfCash = r2(tot / 2);
                const halfAr = r2(tot - halfCash);
                return `Debe: Efectivo y Bancos (${fmtMoney(halfCash, c)}) y Cuentas por Cobrar (${fmtMoney(halfAr, c)}). Haber: Ingresos por Servicios (${fmtMoney(b, c)}) y ${vatName} por Pagar (${fmtMoney(tx, c)}).`;
              })(),
              accounts: ['Efectivo y Bancos', 'Cuentas por Cobrar', 'Ingresos por Servicios', `${vatName} por Pagar`],
              amountChips: (() => {
                const b = 5000;
                const tx = r2((b * vatRate) / 100);
                const tot = r2(b + tx);
                return [r2(tot / 2), b, tx];
              })(),
              expected: (() => {
                const b = 5000;
                const tx = r2((b * vatRate) / 100);
                const tot = r2(b + tx);
                const halfCash = r2(tot / 2);
                const halfAr = r2(tot - halfCash);
                return [
                  { account: 'Efectivo y Bancos', side: 'debe', amount: halfCash },
                  { account: 'Cuentas por Cobrar', side: 'debe', amount: halfAr },
                  { account: 'Ingresos por Servicios', side: 'haber', amount: b },
                  { account: `${vatName} por Pagar`, side: 'haber', amount: tx }
                ];
              })(),
              explanation: '¡Asiento maestro de 4 líneas perfecto! Combina cobro parcial inmediato, cuenta por cobrar a crédito, ingreso devengado neto y pasivo fiscal.'
            },
            {
              type: 'mcq',
              prompt: '¿Qué impacto tiene ese asiento en el Estado de Flujos de Efectivo (Sección 7) de este mes?',
              options: [
                'Entra a Flujo de Operación únicamente la porción cobrada en bancos hoy',
                'Entra a Flujo de Operación el 100% de la factura aunque la mitad sea al crédito',
                'Se clasifica como Flujo de Financiación por el crédito otorgado',
                'No aparece en el Estado de Flujos hasta liquidar el impuesto'
              ],
              correctIndex: 0,
              explanation: 'El Estado de Flujos de Efectivo solo refleja entradas y salidas reales de dinero: únicamente la parte transferida hoy entra en Actividades de Operación.'
            }
          ]
        }
      ]
    }
  ];
}
