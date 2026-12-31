import { r2, esc, fmtMoney } from '../lib/storage.js';

export function getTaxCtx(profile) {
  return {
    c: profile.currency || '$',
    vatName: (profile.vatName || 'IVA').trim(),
    vatRate: Number(profile.vatRate) >= 0 ? Number(profile.vatRate) : 13,
    incName: (profile.incomeTaxName || 'Impuesto de Renta').trim(),
    incRate: Number(profile.incomeTaxRate) >= 0 ? Number(profile.incomeTaxRate) : 25
  };
}

export function buildPlacementQuestions(profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);
  const saleBase = 1000;
  const saleVat = r2((saleBase * vatRate) / 100);
  const saleTotal = r2(saleBase + saleVat);
  const preTax = 2000;
  const incTax = r2((preTax * incRate) / 100);
  const netIncome = r2(preTax - incTax);

  return [
    {
      id: 'p1',
      topic: 'Ecuación Contable',
      type: 'equation',
      prompt: `Una PYME tiene Activos por ${fmtMoney(15000, c)} y Pasivos por ${fmtMoney(6000, c)}. ¿Cuál es el Patrimonio según la ecuación contable?`,
      equation: { activo: 15000, pasivo: 6000, patrimonio: null },
      answer: 9000,
      choices: [9000, 21000, 6000, 11000],
      explanation: `La ecuación contable fundamental es Activo = Pasivo + Patrimonio. Por tanto, Patrimonio = ${fmtMoney(15000, c)} − ${fmtMoney(6000, c)} = ${fmtMoney(9000, c)}.`
    },
    {
      id: 'p2',
      topic: 'Naturaleza de Cuentas',
      type: 'mcq',
      prompt: 'Cuando una empresa compra equipo de cómputo y aumenta su cuenta de Activo, ¿en qué lado del asiento se registra ese aumento?',
      options: [
        'En el Debe (cargo)',
        'En el Haber (abono)',
        'En ambos lados al mismo tiempo',
        'Solo se anota en el Estado de Resultados'
      ],
      correctIndex: 0,
      explanation: 'Las cuentas de Activo tienen naturaleza deudora: aumentan en el Debe y disminuyen en el Haber.'
    },
    {
      id: 'p3',
      topic: 'NIIF para PYMES (Devengo)',
      type: 'mcq',
      prompt: 'Una PYME presta un servicio en diciembre, pero el cliente pagará en enero. Según la base de acumulación (devengo) de NIIF para PYMES, ¿cuándo se reconoce el ingreso?',
      options: [
        'En diciembre, cuando se presta el servicio',
        'En enero, cuando entra el efectivo al banco',
        'Mitad en diciembre y mitad en enero',
        `Solo cuando se pague el ${incName}`
      ],
      correctIndex: 0,
      explanation: 'La Sección 2.36 de NIIF para PYMES exige la base de acumulación (devengo): los ingresos se reconocen cuando se ganan, no cuando se cobran.'
    },
    {
      id: 'p4',
      topic: `Asiento con ${vatName}`,
      type: 'mcq',
      prompt: `La empresa vende mercadería de contado por ${fmtMoney(saleBase, c)} más ${vatName} (${vatRate}%). ¿Cuál es el total que ingresa a Efectivo y cómo se registra el ${vatName}?`,
      options: [
        `Efectivo (Debe) ${fmtMoney(saleTotal, c)} y ${vatName} por Pagar (Haber) ${fmtMoney(saleVat, c)}`,
        `Efectivo (Debe) ${fmtMoney(saleBase, c)} y ${vatName} por Pagar (Debe) ${fmtMoney(saleVat, c)}`,
        `Efectivo (Haber) ${fmtMoney(saleTotal, c)} e Ingresos (Debe) ${fmtMoney(saleBase, c)}`,
        `Efectivo (Debe) ${fmtMoney(saleTotal, c)} y todo va a Ingresos por Ventas`
      ],
      correctIndex: 0,
      explanation: `El ${vatName} cobrado al cliente (${fmtMoney(saleVat, c)}) no es un ingreso de la PYME: es un Pasivo (${vatName} por Pagar) que aumenta en el Haber. A Efectivo entra el total ${fmtMoney(saleTotal, c)}.`
    },
    {
      id: 'p5',
      topic: `Resultados y ${incName}`,
      type: 'mcq',
      prompt: `Si la Utilidad antes de impuestos es ${fmtMoney(preTax, c)} y el ${incName} es de ${incRate}%, ¿cuál es la Utilidad Neta del periodo?`,
      options: [
        fmtMoney(netIncome, c),
        fmtMoney(incTax, c),
        fmtMoney(r2(preTax + incTax), c),
        fmtMoney(preTax, c)
      ],
      correctIndex: 0,
      explanation: `El ${incName} es ${incRate}% de ${fmtMoney(preTax, c)} = ${fmtMoney(incTax, c)}. La Utilidad Neta es ${fmtMoney(preTax, c)} − ${fmtMoney(incTax, c)} = ${fmtMoney(netIncome, c)}.`
    }
  ];
}

export function buildCurriculum(profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);

  const vSaleBase = 1000;
  const vSaleTax = r2((vSaleBase * vatRate) / 100);
  const vSaleTotal = r2(vSaleBase + vSaleTax);

  const vBuyBase = 600;
  const vBuyTax = r2((vBuyBase * vatRate) / 100);
  const vBuyTotal = r2(vBuyBase + vBuyTax);
  const vNetPay = r2(vSaleTax - vBuyTax);

  const erRev = 5000;
  const erCogs = 2000;
  const erOpex = 1000;
  const erPreTax = r2(erRev - erCogs - erOpex);
  const erTax = r2((erPreTax * incRate) / 100);
  const erNet = r2(erPreTax - erTax);

  const capSaleBase = 2000;
  const capSaleTax = r2((capSaleBase * vatRate) / 100);
  const capSaleTotal = r2(capSaleBase + capSaleTax);

  return [
    {
      id: 'u1',
      number: 1,
      title: 'Contabilidad desde Cero',
      subtitle: 'Guía visual paso a paso · Ideal para empezar sin saber nada',
      badge: 'Nivel 1',
      lessons: [
        {
          id: 'u1-l1',
          title: '¿Qué tienes y qué debes?',
          duration: '3 min',
          xp: 30,
          steps: [
            {
              type: 'concept',
              tag: 'Guía Visual · Paso 1',
              title: 'Imagina que abres tu primer negocio',
              body: 'La contabilidad solo ordena 3 preguntas muy simples sobre un negocio: <strong>¿Qué tiene?</strong> (Activo), <strong>¿Qué debe?</strong> (Pasivo) y <strong>¿Qué es suyo de verdad?</strong> (Patrimonio).',
              visualId: 'business-map',
              bullets: [],
              tip: 'Toca los botones Activo, Pasivo y Patrimonio arriba para ver ejemplos reales antes de practicar.'
            },
            {
              type: 'mcq',
              prompt: 'Imagina que abres una venta de batidos en el colegio y compras una licuadora para preparar las bebidas. Según la guía, ¿qué es esa licuadora?',
              options: [
                'Un ACTIVO (es algo con valor que el negocio tiene y usa)',
                'Un PASIVO (porque es una deuda con un banco)',
                'Un GASTO de alquiler',
                'Una pérdida de dinero'
              ],
              correctIndex: 0,
              explanation: '¡Exacto! Todo lo que el negocio TIENE y controla (dinero, licuadora, productos para vender) es un ACTIVO.'
            },
            {
              type: 'classify',
              prompt: '¡Tu turno! Ordena cada elemento de la Cafetería de Sofía en Activo, Pasivo o Patrimonio:',
              categories: ['Activo', 'Pasivo', 'Patrimonio'],
              items: [
                { label: 'Dinero en efectivo en la caja', answer: 'Activo' },
                { label: 'Préstamo que debes devolver al banco', answer: 'Pasivo' },
                { label: 'Ahorros propios que pusiste para abrir', answer: 'Patrimonio' },
                { label: 'Mesas, sillas y licuadora del local', answer: 'Activo' }
              ],
              explanation: 'Dinero y equipo son lo que TIENES (Activo); el préstamo es lo que DEBES (Pasivo); tus ahorros aportados son lo TUYO (Patrimonio).'
            }
          ]
        },
        {
          id: 'u1-l2',
          title: 'Ingresos vs. Gastos: ¿Ganaste?',
          duration: '3 min',
          xp: 30,
          steps: [
            {
              type: 'concept',
              tag: 'Guía Visual · Paso 2',
              title: '¿Cómo saber si tu negocio ganó dinero?',
              body: 'Además de lo que tienes y debes, cada día hay dinero que <strong>entra por tus ventas (Ingresos)</strong> y dinero que <strong>necesitas gastar para operar (Gastos)</strong>.',
              visualId: 'profit-flow',
              bullets: [],
              tip: 'Prueba los botones "Día lento", "Día normal" y "¡Día récord!" para ver cómo cambia la ganancia.'
            },
            {
              type: 'mcq',
              prompt: `Hoy vendiste ${fmtMoney(250, c)} en batidos (Ingresos) y gastaste ${fmtMoney(150, c)} en frutas, vasos y luz (Gastos). ¿Cuál fue el resultado del día?`,
              options: [
                `Una GANANCIA (Utilidad) de ${fmtMoney(100, c)}`,
                `Una PÉRDIDA de ${fmtMoney(100, c)}`,
                `Una GANANCIA de ${fmtMoney(400, c)}`,
                `No ganaste ni perdiste (${fmtMoney(0, c)})`
              ],
              correctIndex: 0,
              explanation: `Ingresos (${fmtMoney(250, c)}) − Gastos (${fmtMoney(150, c)}) = Ganancia de ${fmtMoney(100, c)}.`
            },
            {
              type: 'classify',
              prompt: 'Clasifica estos movimientos diarios de la cafetería en Ingreso o Gasto:',
              categories: ['Ingreso', 'Gasto'],
              items: [
                { label: 'Venta de batidos y café a clientes', answer: 'Ingreso' },
                { label: 'Recibo de electricidad del local', answer: 'Gasto' },
                { label: 'Pago de internet y limpieza', answer: 'Gasto' },
                { label: 'Venta de sándwiches en el recreo', answer: 'Ingreso' }
              ],
              explanation: 'Las ventas generan entradas por tu trabajo (Ingresos); luz, internet y limpieza son consumos necesarios para operar (Gastos).'
            }
          ]
        },
        {
          id: 'u1-l3',
          title: 'La Balanza Mágica',
          duration: '4 min',
          xp: 35,
          steps: [
            {
              type: 'concept',
              tag: 'Guía Visual · Ecuación Contable',
              title: 'Activo = Pasivo + Patrimonio',
              body: 'Todo lo que tiene un negocio salió de dos lados: <strong>dinero prestado (Pasivo)</strong> o <strong>dinero propio (Patrimonio)</strong>. Por eso la balanza SIEMPRE está en equilibrio.',
              visualId: 'balance-scale',
              bullets: [],
              tip: 'Toca los pasos 1, 2 y 3 debajo de la balanza para ver en vivo por qué nunca se inclina.'
            },
            {
              type: 'equation',
              prompt: `La cafetería tiene Activos por ${fmtMoney(1000, c)} y debe un préstamo (Pasivo) de ${fmtMoney(400, c)}. ¿Cuánto es realmente tuyo (Patrimonio)?`,
              equation: { activo: 1000, pasivo: 400, patrimonio: null },
              answer: 600,
              choices: [600, 1400, 400, 500],
              explanation: `Para que la balanza cuadre: ${fmtMoney(400, c)} + Patrimonio = ${fmtMoney(1000, c)} → Patrimonio = ${fmtMoney(1000, c)} − ${fmtMoney(400, c)} = ${fmtMoney(600, c)}.`
            },
            {
              type: 'equation',
              prompt: `Si un emprendimiento tiene deudas (Pasivo) por ${fmtMoney(200, c)} y capital propio (Patrimonio) por ${fmtMoney(800, c)}, ¿cuánto suman sus Activos?`,
              equation: { activo: null, pasivo: 200, patrimonio: 800 },
              answer: 1000,
              choices: [1000, 600, 800, 1200],
              explanation: `Activo = Pasivo + Patrimonio = 200 + 800 = ${fmtMoney(1000, c)}.`
            },
            {
              type: 'mcq',
              prompt: `Tienes ${fmtMoney(800, c)} en Activos y compras una tablet para cobrar por ${fmtMoney(300, c)} pagando en efectivo. ¿Qué pasa con el total de Activos?`,
              options: [
                'Sigue igual en ' + fmtMoney(800, c) + ' (cambiaste dinero por una tablet)',
                'Sube a ' + fmtMoney(1100, c),
                'Baja a ' + fmtMoney(500, c),
                'Aumenta tu deuda (Pasivo) en ' + fmtMoney(300, c)
              ],
              correctIndex: 0,
              explanation: 'Solo cambiaste un Activo por otro: bajó Efectivo (−300) y subió Equipo (+300). La suma total del lado izquierdo sigue siendo exactamente ' + fmtMoney(800, c) + '.'
            }
          ]
        },
        {
          id: 'u1-l4',
          title: 'El Reloj de los 12 Meses',
          duration: '4 min',
          xp: 40,
          steps: [
            {
              type: 'concept',
              tag: 'Guía Visual · NIIF Sección 4',
              title: 'Corriente vs. No Corriente',
              body: 'Las <strong>NIIF para PYMES (Sección 4)</strong> usan una regla facilísima para ordenar el balance: todo depende de si dura o se paga en <strong>menos o más de 12 meses</strong>.',
              visualId: 'timeline-12m',
              bullets: [],
              tip: 'Recuerda: "Corriente" equivale a corto plazo / circulante; "No Corriente" incluye el antiguo "activo fijo" y las deudas a largo plazo.'
            },
            {
              type: 'classify',
              prompt: 'Usa la regla de los 12 meses para clasificar estos Activos:',
              categories: ['Activo Corriente', 'Activo No Corriente'],
              items: [
                { label: 'Dinero en efectivo en caja (hoy)', answer: 'Activo Corriente' },
                { label: 'Computadora del negocio (dura 4 años)', answer: 'Activo No Corriente' },
                { label: 'Productos para vender esta semana', answer: 'Activo Corriente' },
                { label: 'Moto de entregas (dura 5 años)', answer: 'Activo No Corriente' }
              ],
              explanation: 'Efectivo y productos rotan en días o meses (Corriente ≤ 12 meses); computadora y moto duran varios años (No Corriente > 12 meses).'
            },
            {
              type: 'classify',
              prompt: 'Ahora clasifica estas deudas (Pasivos) con la misma regla de 12 meses:',
              categories: ['Pasivo Corriente', 'Pasivo No Corriente'],
              items: [
                { label: 'Factura de proveedor (vence en 30 días)', answer: 'Pasivo Corriente' },
                { label: 'Préstamo bancario (a pagar en 5 años)', answer: 'Pasivo No Corriente' },
                { label: `${vatName} por pagar el próximo mes`, answer: 'Pasivo Corriente' }
              ],
              explanation: 'Deudas a 30 días o del próximo mes son Pasivo Corriente; un préstamo a 5 años es Pasivo No Corriente.'
            }
          ]
        }
      ]
    },
    {
      id: 'u2',
      number: 2,
      title: 'Partida Doble y Libro Diario',
      subtitle: 'Debe, Haber y Construcción de Asientos Reales',
      badge: 'Práctico',
      lessons: [
        {
          id: 'u2-l1',
          title: 'Naturaleza: Debe y Haber',
          duration: '4 min',
          xp: 40,
          steps: [
            {
              type: 'concept',
              tag: 'Mecánica Contable',
              title: '¿Dónde aumenta cada cuenta?',
              body: 'En contabilidad, "Debe" significa lado izquierdo y "Haber" lado derecho. No significan "bueno" ni "malo".',
              bullets: [
                '<strong>Naturaleza Deudora (Aumentan en el DEBE):</strong> Activos y Gastos.',
                '<strong>Naturaleza Acreedora (Aumentan en el HABER):</strong> Pasivos, Patrimonio e Ingresos.'
              ],
              tip: 'Truco de memoria: "AG" (Activos y Gastos) nacen y crecen en el DEBE. Los otros tres crecen en el HABER.'
            },
            {
              type: 'classify',
              prompt: 'Indica por qué lado AUMENTA cada una de estas cuentas:',
              categories: ['Aumenta en DEBE', 'Aumenta en HABER'],
              items: [
                { label: 'Efectivo y Bancos (Activo)', answer: 'Aumenta en DEBE' },
                { label: 'Cuentas por Pagar (Pasivo)', answer: 'Aumenta en HABER' },
                { label: 'Gasto por Alquiler (Gasto)', answer: 'Aumenta en DEBE' },
                { label: 'Ingresos por Ventas (Ingreso)', answer: 'Aumenta en HABER' }
              ],
              explanation: 'Activos y Gastos aumentan en el Debe; Pasivos e Ingresos aumentan en el Haber.'
            },
            {
              type: 'mcq',
              prompt: `Si la PYME paga ${fmtMoney(500, c)} de su cuenta bancaria para cancelar una deuda con un proveedor, ¿cómo se registra la salida de Efectivo?`,
              options: [
                'Efectivo se anota en el HABER porque es un Activo que disminuye',
                'Efectivo se anota en el DEBE porque siempre va ahí',
                'No se registra hasta el final del mes',
                'Se anota como Gasto en el HABER'
              ],
              correctIndex: 0,
              explanation: 'Al ser un Activo (naturaleza deudora), cuando el Efectivo disminuye se registra en el lado contrario: el HABER.'
            }
          ]
        },
        {
          id: 'u2-l2',
          title: 'Tu Primer Asiento de Diario',
          duration: '5 min',
          xp: 50,
          steps: [
            {
              type: 'concept',
              tag: 'Libro Diario',
              title: 'Construyendo asientos paso a paso',
              body: 'Un asiento de diario registra una operación afectando al menos dos cuentas. Regla inquebrantable: <strong>Total Debe = Total Haber</strong>.',
              bullets: [
                'Paso 1: Identifica qué cuentas participan.',
                'Paso 2: Pregúntate si cada cuenta aumenta o disminuye.',
                'Paso 3: Coloca cada monto en el Debe o en el Haber y verifica que cuadre.'
              ],
              tip: 'Toca las fichas de monto para llenar cada línea rápidamente desde tu teléfono.'
            },
            {
              type: 'journal',
              prompt: `El propietario inicia su PYME aportando ${fmtMoney(5000, c)} en efectivo depositados en la cuenta bancaria del negocio.`,
              hint: 'Aumenta Efectivo (Activo → Debe) y aumenta Capital Social (Patrimonio → Haber).',
              accounts: ['Efectivo y Bancos', 'Capital Social', 'Cuentas por Pagar', 'Ingresos por Ventas'],
              amountChips: [5000, 2500, 1000],
              expected: [
                { account: 'Efectivo y Bancos', side: 'debe', amount: 5000 },
                { account: 'Capital Social', side: 'haber', amount: 5000 }
              ],
              explanation: `El aporte de capital incrementa el Activo Efectivo en el Debe (${fmtMoney(5000, c)}) y el Patrimonio Capital Social en el Haber (${fmtMoney(5000, c)}).`
            },
            {
              type: 'journal',
              prompt: `La PYME paga de contado ${fmtMoney(800, c)} por el alquiler mensual de la oficina.`,
              hint: 'Aumenta Gasto por Alquiler (Gasto → Debe) y disminuye Efectivo (Activo → Haber).',
              accounts: ['Gasto por Alquiler', 'Efectivo y Bancos', 'Mobiliario y Equipo', 'Cuentas por Pagar'],
              amountChips: [800, 400, 1600],
              expected: [
                { account: 'Gasto por Alquiler', side: 'debe', amount: 800 },
                { account: 'Efectivo y Bancos', side: 'haber', amount: 800 }
              ],
              explanation: `Los gastos aumentan en el Debe (${fmtMoney(800, c)}) y la salida de efectivo disminuye el Activo en el Haber (${fmtMoney(800, c)}).`
            }
          ]
        },
        {
          id: 'u2-l3',
          title: 'Operaciones al Crédito',
          duration: '5 min',
          xp: 50,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Base de Devengo',
              title: 'Sin efectivo hoy, pero SÍ hay asiento hoy',
              body: 'En los negocios reales, muchas compras y ventas se hacen a plazo (30 o 60 días). Gracias a la base de devengo, se registran de inmediato:',
              bullets: [
                '<strong>Venta al crédito:</strong> Nace un Activo llamado <em>Cuentas por Cobrar</em> (Debe).',
                '<strong>Compra al crédito:</strong> Nace un Pasivo llamado <em>Cuentas por Pagar</em> (Haber).'
              ],
              tip: 'Cuando el cliente pague días después, harás un segundo asiento: Debe Efectivo / Haber Cuentas por Cobrar.'
            },
            {
              type: 'journal',
              prompt: `La PYME compra mercadería para revender (Inventario) por ${fmtMoney(1500, c)} al crédito (30 días) sin impuestos.`,
              hint: 'Aumenta Inventarios (Activo → Debe) y aumenta Cuentas por Pagar (Pasivo → Haber).',
              accounts: ['Inventarios', 'Cuentas por Pagar', 'Efectivo y Bancos', 'Cuentas por Cobrar'],
              amountChips: [1500, 750, 3000],
              expected: [
                { account: 'Inventarios', side: 'debe', amount: 1500 },
                { account: 'Cuentas por Pagar', side: 'haber', amount: 1500 }
              ],
              explanation: 'Al comprar al crédito no sale efectivo: aumenta el Activo Inventarios en el Debe y el Pasivo Cuentas por Pagar en el Haber.'
            },
            {
              type: 'journal',
              prompt: `La PYME presta servicios de consultoría al crédito por ${fmtMoney(1200, c)} (exento de impuestos).`,
              hint: 'Aumenta Cuentas por Cobrar (Activo → Debe) y aumenta Ingresos por Servicios (Ingreso → Haber).',
              accounts: ['Cuentas por Cobrar', 'Ingresos por Servicios', 'Efectivo y Bancos', 'Cuentas por Pagar'],
              amountChips: [1200, 600, 2400],
              expected: [
                { account: 'Cuentas por Cobrar', side: 'debe', amount: 1200 },
                { account: 'Ingresos por Servicios', side: 'haber', amount: 1200 }
              ],
              explanation: 'El ingreso se reconoce al prestar el servicio (Haber) y el derecho de cobro se registra en Cuentas por Cobrar (Debe).'
            }
          ]
        }
      ]
    },
    {
      id: 'u3',
      number: 3,
      title: `${vatName} (${vatRate}%) y Mayorización`,
      subtitle: `Aplicación dinámica de ${vatName} y Cuentas T`,
      badge: 'Intermedio',
      lessons: [
        {
          id: 'u3-l1',
          title: `${vatName} en Ventas (Débito Fiscal)`,
          duration: '5 min',
          xp: 55,
          steps: [
            {
              type: 'concept',
              tag: `Impuesto configurado: ${vatName} (${vatRate}%)`,
              title: `¿Por qué el ${vatName} de una venta NO es ingreso?`,
              body: `En tu perfil definiste el impuesto al valor agregado como <strong>${esc(vatName)} (${vatRate}%)</strong>. Al vender, recaudas este impuesto para el Estado:`,
              bullets: [
                `Precio base de venta: <strong>${fmtMoney(vSaleBase, c)}</strong> → Ingresos por Ventas (Haber).`,
                `${esc(vatName)} (${vatRate}%): <strong>${fmtMoney(vSaleTax, c)}</strong> → ${esc(vatName)} por Pagar (Pasivo, Haber).`,
                `Total que paga el cliente: <strong>${fmtMoney(vSaleTotal, c)}</strong> → Efectivo y Bancos (Activo, Debe).`
              ],
              tip: 'Si cambias la tasa o nombre del impuesto en Perfil, estos ejercicios se recalculan al instante.'
            },
            {
              type: 'journal',
              prompt: `La PYME vende mercadería de contado por ${fmtMoney(vSaleBase, c)} más ${vatName} del ${vatRate}%. Construye el asiento completo:`,
              hint: `Debe: Efectivo (${fmtMoney(vSaleTotal, c)}). Haber: Ingresos por Ventas (${fmtMoney(vSaleBase, c)}) y ${vatName} por Pagar (${fmtMoney(vSaleTax, c)}).`,
              accounts: ['Efectivo y Bancos', 'Ingresos por Ventas', `${vatName} por Pagar`, `${vatName} Crédito Fiscal`],
              amountChips: [vSaleTotal, vSaleBase, vSaleTax],
              expected: [
                { account: 'Efectivo y Bancos', side: 'debe', amount: vSaleTotal },
                { account: 'Ingresos por Ventas', side: 'haber', amount: vSaleBase },
                { account: `${vatName} por Pagar`, side: 'haber', amount: vSaleTax }
              ],
              explanation: `¡Exacto! El cliente entrega ${fmtMoney(vSaleTotal, c)} (Debe), pero solo ${fmtMoney(vSaleBase, c)} es ingreso real; los ${fmtMoney(vSaleTax, c)} de ${vatName} son un pasivo con el fisco.`
            }
          ]
        },
        {
          id: 'u3-l2',
          title: `${vatName} en Compras y Liquidación`,
          duration: '5 min',
          xp: 60,
          steps: [
            {
              type: 'concept',
              tag: `Crédito Fiscal · ${vatName} ${vatRate}%`,
              title: `Compensando el ${vatName} de compras y ventas`,
              body: `Cuando la PYME compra insumos gravados, paga ${esc(vatName)} a su proveedor. Ese impuesto genera un <strong>Crédito Fiscal (Activo)</strong> que se resta del ${esc(vatName)} cobrado en ventas:`,
              bullets: [
                `Cobraste <strong>${fmtMoney(vSaleTax, c)}</strong> de ${esc(vatName)} en ventas (Débito Fiscal),`,
                `y pagaste <strong>${fmtMoney(vBuyTax, c)}</strong> de ${esc(vatName)} en compras (Crédito Fiscal).`,
                `Al fisco solo le transfieres la diferencia neta: <strong>${fmtMoney(vNetPay, c)}</strong>.`
              ],
              tip: 'El IVA/IGV/ITBMS es un impuesto neutro para la PYME formal: el costo final lo asume el consumidor final.'
            },
            {
              type: 'journal',
              prompt: `La PYME compra Inventarios de contado por ${fmtMoney(vBuyBase, c)} más ${vatName} del ${vatRate}%. Registra la compra:`,
              hint: `Debe: Inventarios (${fmtMoney(vBuyBase, c)}) y ${vatName} Crédito Fiscal (${fmtMoney(vBuyTax, c)}). Haber: Efectivo (${fmtMoney(vBuyTotal, c)}).`,
              accounts: ['Inventarios', `${vatName} Crédito Fiscal`, 'Efectivo y Bancos', `${vatName} por Pagar`],
              amountChips: [vBuyBase, vBuyTax, vBuyTotal],
              expected: [
                { account: 'Inventarios', side: 'debe', amount: vBuyBase },
                { account: `${vatName} Crédito Fiscal`, side: 'debe', amount: vBuyTax },
                { account: 'Efectivo y Bancos', side: 'haber', amount: vBuyTotal }
              ],
              explanation: `El inventario se registra a su costo neto (${fmtMoney(vBuyBase, c)}), el ${vatName} pagado va a Crédito Fiscal en el Debe (${fmtMoney(vBuyTax, c)}), y sale el total ${fmtMoney(vBuyTotal, c)} de Efectivo.`
            },
            {
              type: 'mcq',
              prompt: `Durante el mes, la PYME acumuló ${vatName} por Pagar (ventas) de ${fmtMoney(vSaleTax, c)} y ${vatName} Crédito Fiscal (compras) de ${fmtMoney(vBuyTax, c)}. ¿Cuánto ${vatName} neto debe pagar al Estado?`,
              options: [
                fmtMoney(vNetPay, c),
                fmtMoney(r2(vSaleTax + vBuyTax), c),
                fmtMoney(vSaleTax, c),
                fmtMoney(vBuyTax, c)
              ],
              correctIndex: 0,
              explanation: `Liquidación de ${vatName} = Débito Fiscal (${fmtMoney(vSaleTax, c)}) − Crédito Fiscal (${fmtMoney(vBuyTax, c)}) = ${fmtMoney(vNetPay, c)}.`
            }
          ]
        },
        {
          id: 'u3-l3',
          title: 'Cuentas T y Balance de Comprobación',
          duration: '4 min',
          xp: 55,
          steps: [
            {
              type: 'concept',
              tag: 'Libro Mayor',
              title: 'De los asientos a las Cuentas T',
              body: 'Después de registrar asientos en el Libro Diario, agrupamos los movimientos de cada cuenta en su propia <strong>Cuenta T</strong> (Mayorización) para conocer su saldo.',
              bullets: [
                'Sumamos los cargos del <strong>Debe</strong> y los abonos del <strong>Haber</strong>.',
                'Restamos el lado menor al mayor para obtener el <strong>Saldo Final</strong>.',
                'Con todos los saldos armamos el <strong>Balance de Comprobación</strong>.'
              ],
              tip: 'Si el Balance de Comprobación cuadra (Saldos Deudores = Saldos Acreedores), estamos listos para Estados Financieros.'
            },
            {
              type: 'taccount',
              prompt: 'Analiza los movimientos de la Cuenta T de "Efectivo y Bancos" y determina su saldo final:',
              accountName: 'Efectivo y Bancos (Activo)',
              debeItems: [
                { desc: 'Aporte inicial', amount: 5000 },
                { desc: 'Cobro a cliente', amount: 1800 }
              ],
              haberItems: [
                { desc: 'Pago de alquiler', amount: 800 },
                { desc: 'Compra de equipo', amount: 1500 }
              ],
              expectedBalance: 4500,
              expectedSide: 'deudor',
              choices: [
                { label: `${fmtMoney(4500, c)} (Saldo Deudor)`, value: '4500-deudor' },
                { label: `${fmtMoney(4500, c)} (Saldo Acreedor)`, value: '4500-acreedor' },
                { label: `${fmtMoney(9100, c)} (Saldo Deudor)`, value: '9100-deudor' },
                { label: `${fmtMoney(2300, c)} (Saldo Acreedor)`, value: '2300-acreedor' }
              ],
              explanation: `Total Debe = ${fmtMoney(6800, c)}; Total Haber = ${fmtMoney(2300, c)}. Diferencia = ${fmtMoney(6800, c)} − ${fmtMoney(2300, c)} = ${fmtMoney(4500, c)} en el lado mayor (Saldo Deudor).`
            },
            {
              type: 'mcq',
              prompt: '¿Qué garantiza un Balance de Comprobación cuadrado?',
              options: [
                'Que se respetó la igualdad Debe = Haber en todos los asientos mayorizados',
                'Que la empresa obtuvo utilidades obligatoriamente',
                'Que no hace falta emitir Estados Financieros',
                'Que todos los impuestos ya fueron pagados'
              ],
              correctIndex: 0,
              explanation: 'El Balance de Comprobación verifica la igualdad matemática de la partida doble (Debe = Haber) antes de preparar los estados financieros.'
            }
          ]
        }
      ]
    },
    {
      id: 'u4',
      number: 4,
      title: 'Estados Financieros NIIF PYMES',
      subtitle: `Secciones 4, 5 y 29 · Resultados, ${incName} y Situación`,
      badge: 'Avanzado',
      lessons: [
        {
          id: 'u4-l1',
          title: `Estado de Resultados y ${incName}`,
          duration: '5 min',
          xp: 65,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 5 y 29',
              title: 'Midiendo la rentabilidad real de la PYME',
              body: `El <strong>Estado del Resultado Integral</strong> muestra paso a paso cómo los ingresos se convierten en utilidad neta, aplicando tu tasa de <strong>${esc(incName)} (${incRate}%)</strong>:`,
              bullets: [
                'Ingresos por Ventas − Costo de Ventas = <strong>Utilidad Bruta</strong>',
                'Utilidad Bruta − Gastos Operativos = <strong>Utilidad antes de Impuestos</strong>',
                `Utilidad antes de Impuestos − ${esc(incName)} (${incRate}%) = <strong>Utilidad Neta</strong>`
              ],
              tip: 'La Utilidad Neta luego se traslada al Patrimonio dentro del Estado de Situación Financiera.'
            },
            {
              type: 'statement',
              prompt: `Completa el Estado de Resultados aplicando el ${incName} (${incRate}%) configurado:`,
              statementTitle: 'Estado del Resultado Integral (Periodo Actual)',
              rows: [
                { label: 'Ingresos por Ventas', value: erRev, kind: 'normal' },
                { label: '(-) Costo de Ventas', value: -erCogs, kind: 'normal' },
                { label: 'Utilidad Bruta', value: r2(erRev - erCogs), kind: 'subtotal' },
                { label: '(-) Gastos Operativos', value: -erOpex, kind: 'normal' },
                { label: 'Utilidad antes de Impuestos', value: erPreTax, kind: 'subtotal' },
                { label: `(-) ${incName} (${incRate}%)`, value: null, kind: 'missing' },
                { label: 'Utilidad Neta del Periodo', value: null, kind: 'missing-total' }
              ],
              question: `¿Cuál es el monto del ${incName} (${incRate}%) y la Utilidad Neta final?`,
              options: [
                { label: `${incName}: ${fmtMoney(erTax, c)} | Utilidad Neta: ${fmtMoney(erNet, c)}`, correct: true },
                { label: `${incName}: ${fmtMoney(r2((erRev * incRate) / 100), c)} | Utilidad Neta: ${fmtMoney(r2(erPreTax - r2((erRev * incRate) / 100)), c)}`, correct: false },
                { label: `${incName}: ${fmtMoney(erNet, c)} | Utilidad Neta: ${fmtMoney(erTax, c)}`, correct: false }
              ],
              explanation: `El ${incName} se calcula sobre la Utilidad antes de Impuestos (${fmtMoney(erPreTax, c)} × ${incRate}% = ${fmtMoney(erTax, c)}), NO sobre las ventas brutas. Utilidad Neta = ${fmtMoney(erNet, c)}.`
            }
          ]
        },
        {
          id: 'u4-l2',
          title: 'Estado de Situación Financiera',
          duration: '5 min',
          xp: 65,
          steps: [
            {
              type: 'concept',
              tag: 'NIIF PYMES · Sección 4',
              title: 'La fotografía financiera al cierre',
              body: 'El <strong>Estado de Situación Financiera</strong> ordena Activos (Corrientes y No Corrientes), Pasivos (Corrientes y No Corrientes) y Patrimonio, incluyendo la Utilidad Neta.',
              bullets: [
                '<strong>Total Activos</strong> debe ser exactamente igual a <strong>Total Pasivos + Patrimonio</strong>.',
                'Conecta directamente con el Estado de Resultados a través de la cuenta <em>Resultado del Periodo</em>.'
              ],
              tip: 'En ACCOUNTI Control generarás este estado financiero automáticamente con cada asiento de tus negocios.'
            },
            {
              type: 'statement',
              prompt: 'Revisa este Estado de Situación Financiera de una PYME y encuentra el Total de Patrimonio que lo cuadra:',
              statementTitle: 'Estado de Situación Financiera (NIIF para PYMES)',
              rows: [
                { label: 'Activo Corriente (Efectivo + Inventario)', value: 9500, kind: 'normal' },
                { label: 'Activo No Corriente (Propiedades, planta y equipo)', value: 12500, kind: 'normal' },
                { label: 'TOTAL ACTIVOS', value: 22000, kind: 'subtotal' },
                { label: 'Pasivo Corriente (Proveedores + Impuestos)', value: 4000, kind: 'normal' },
                { label: 'Pasivo No Corriente (Préstamo LP)', value: 6000, kind: 'normal' },
                { label: 'TOTAL PASIVOS', value: 10000, kind: 'subtotal' },
                { label: 'TOTAL PATRIMONIO (Capital + Utilidad Neta)', value: null, kind: 'missing-total' }
              ],
              question: '¿Qué monto de Patrimonio hace cuadrar el Estado de Situación Financiera?',
              options: [
                { label: fmtMoney(12000, c), correct: true },
                { label: fmtMoney(32000, c), correct: false },
                { label: fmtMoney(10000, c), correct: false }
              ],
              explanation: `Total Activos (${fmtMoney(22000, c)}) − Total Pasivos (${fmtMoney(10000, c)}) = Patrimonio de ${fmtMoney(12000, c)}.`
            }
          ]
        },
        {
          id: 'u4-l3',
          title: 'Caso Integral: Ciclo Completo',
          duration: '6 min',
          xp: 80,
          steps: [
            {
              type: 'concept',
              tag: 'Desafío Final NIIF PYMES',
              title: 'Pon a prueba todo lo aprendido',
              body: `En este reto final combinarás partida doble, cálculo dinámico de impuestos (${esc(vatName)} y ${esc(incName)}) e interpretación de estados financieros.`,
              bullets: [
                `Registra una venta al crédito gravada con ${esc(vatName)} (${vatRate}%).`,
                'Identifica el efecto en los Estados Financieros según NIIF para PYMES.'
              ],
              tip: 'Al completar esta lección alcanzas el nivel máximo de la ruta inicial de ACCOUNTI Studio.'
            },
            {
              type: 'journal',
              prompt: `Una PYME factura servicios profesionales al crédito por ${fmtMoney(capSaleBase, c)} más ${vatName} (${vatRate}%). Registra el asiento:`,
              hint: `Debe: Cuentas por Cobrar (${fmtMoney(capSaleTotal, c)}). Haber: Ingresos por Servicios (${fmtMoney(capSaleBase, c)}) y ${vatName} por Pagar (${fmtMoney(capSaleTax, c)}).`,
              accounts: ['Cuentas por Cobrar', 'Ingresos por Servicios', `${vatName} por Pagar`, 'Efectivo y Bancos'],
              amountChips: [capSaleTotal, capSaleBase, capSaleTax],
              expected: [
                { account: 'Cuentas por Cobrar', side: 'debe', amount: capSaleTotal },
                { account: 'Ingresos por Servicios', side: 'haber', amount: capSaleBase },
                { account: `${vatName} por Pagar`, side: 'haber', amount: capSaleTax }
              ],
              explanation: `Excelente dominio: Cuentas por Cobrar recibe el total facturado (${fmtMoney(capSaleTotal, c)}), Ingresos solo la base (${fmtMoney(capSaleBase, c)}) y ${vatName} por Pagar el impuesto (${fmtMoney(capSaleTax, c)}).`
            },
            {
              type: 'mcq',
              prompt: `Tras el asiento anterior (venta al crédito por ${fmtMoney(capSaleBase, c)} + ${vatName} ${fmtMoney(capSaleTax, c)}), ¿en qué Estados Financieros aparecen las cuentas involucradas?`,
              options: [
                `Cuentas por Cobrar y ${vatName} por Pagar en Situación Financiera; Ingresos por Servicios en Resultados`,
                'Todas van al Estado de Resultados únicamente',
                'Todas van al Estado de Situación Financiera únicamente',
                'Ninguna aparece hasta que el cliente pague en efectivo'
              ],
              correctIndex: 0,
              explanation: `Cuentas por Cobrar (Activo Corriente) y ${vatName} por Pagar (Pasivo Corriente) pertenecen al Estado de Situación Financiera; Ingresos por Servicios va al Estado del Resultado Integral.`
            }
          ]
        }
      ]
    }
  ];
}

export function generatePracticeStep(profile) {
  const { c, vatName, vatRate, incName, incRate } = getTaxCtx(profile);
  const bases = [500, 1000, 1500, 2000, 2500, 4000];
  const base = bases[Math.floor(Math.random() * bases.length)];
  const vat = r2((base * vatRate) / 100);
  const total = r2(base + vat);
  const inc = r2((base * incRate) / 100);
  const net = r2(base - inc);

  const templates = [
    () => ({
      type: 'journal',
      prompt: `[Práctica] Venta de contado de mercadería por ${fmtMoney(base, c)} más ${vatName} (${vatRate}%).`,
      hint: `Debe: Efectivo (${fmtMoney(total, c)}). Haber: Ingresos por Ventas (${fmtMoney(base, c)}) y ${vatName} por Pagar (${fmtMoney(vat, c)}).`,
      accounts: ['Efectivo y Bancos', 'Ingresos por Ventas', `${vatName} por Pagar`, 'Cuentas por Cobrar'],
      amountChips: [total, base, vat],
      expected: [
        { account: 'Efectivo y Bancos', side: 'debe', amount: total },
        { account: 'Ingresos por Ventas', side: 'haber', amount: base },
        { account: `${vatName} por Pagar`, side: 'haber', amount: vat }
      ],
      explanation: `Efectivo sube en el Debe por ${fmtMoney(total, c)}; Ingresos por Ventas (${fmtMoney(base, c)}) y ${vatName} por Pagar (${fmtMoney(vat, c)}) suben en el Haber.`
    }),
    () => ({
      type: 'journal',
      prompt: `[Práctica] Compra al crédito de inventario por ${fmtMoney(base, c)} más ${vatName} (${vatRate}%).`,
      hint: `Debe: Inventarios (${fmtMoney(base, c)}) y ${vatName} Crédito Fiscal (${fmtMoney(vat, c)}). Haber: Cuentas por Pagar (${fmtMoney(total, c)}).`,
      accounts: ['Inventarios', `${vatName} Crédito Fiscal`, 'Cuentas por Pagar', 'Efectivo y Bancos'],
      amountChips: [base, vat, total],
      expected: [
        { account: 'Inventarios', side: 'debe', amount: base },
        { account: `${vatName} Crédito Fiscal`, side: 'debe', amount: vat },
        { account: 'Cuentas por Pagar', side: 'haber', amount: total }
      ],
      explanation: `Inventarios (${fmtMoney(base, c)}) y ${vatName} Crédito Fiscal (${fmtMoney(vat, c)}) van al Debe; la obligación total (${fmtMoney(total, c)}) va a Cuentas por Pagar en el Haber.`
    }),
    () => ({
      type: 'equation',
      prompt: `[Práctica] Una PYME reporta Activos por ${fmtMoney(base * 3, c)} y Pasivos por ${fmtMoney(base, c)}. ¿Cuál es su Patrimonio?`,
      equation: { activo: base * 3, pasivo: base, patrimonio: null },
      answer: base * 2,
      choices: [base * 2, base * 4, base, r2(base * 1.5)],
      explanation: `Patrimonio = Activo − Pasivo = ${fmtMoney(base * 3, c)} − ${fmtMoney(base, c)} = ${fmtMoney(base * 2, c)}.`
    }),
    () => ({
      type: 'mcq',
      prompt: `[Práctica] Si la Utilidad antes de impuestos de una PYME es ${fmtMoney(base, c)} y el ${incName} es ${incRate}%, ¿cuál es la Utilidad Neta?`,
      options: [fmtMoney(net, c), fmtMoney(inc, c), fmtMoney(r2(base + inc), c), fmtMoney(r2(base / 2), c)],
      correctIndex: 0,
      explanation: `${incName} = ${fmtMoney(inc, c)}. Utilidad Neta = ${fmtMoney(base, c)} − ${fmtMoney(inc, c)} = ${fmtMoney(net, c)}.`
    })
  ];

  return templates[Math.floor(Math.random() * templates.length)]();
}
