# ACCOUNTI Studio (Android)

**ACCOUNTI Studio** es una aplicación móvil para **Android** inspirada en Duolingo y Mimo para aprender **Contaduría Privada paso a paso con base en NIIF para PYMES**.

Construida con **Vite + Capacitor 7 (Android nativo)** y soporte **PWA offline**.

---

## Características principales

- **Perfil del estudiante y configuración fiscal por país:** captura nombre, fecha de nacimiento (calendario), país de origen, moneda genérica (`$` o `UM`) y permite personalizar el nombre y tasa del **Impuesto al Valor Agregado** (IVA, IGV, ITBMS, ISV, etc.) y del **Impuesto de Renta** (ISR, Renta, IRAE, etc.).
- **Color personalizable y mascota ACCOUNTI:** elige el color principal de toda la app (8 tonos + selector libre) al inscribirte o en Perfil, y recibe tu mascota que combina con tu color: **Don Trazo** (bolígrafo con bigote) para hombre o **Plumi** (lapicero con cola de Barbie) para mujer, con reacciones animadas en cada ejercicio.
- **Test introductorio de nivelación (5 preguntas):** diagnostica el nivel actual (Inicial, Intermedio o Avanzado) y desbloquea unidades automáticamente.
- **Ruta de aprendizaje NIIF para PYMES (4 unidades, 12 lecciones):**
  1. Fundamentos NIIF para PYMES (Elementos, Ecuación Contable, Corriente vs. No Corriente según Sección 4).
  2. Partida Doble y Libro Diario (Debe/Haber, asientos de contado y al crédito).
  3. Impuesto al Valor Agregado dinámico y Mayorización (Débito/Crédito Fiscal, Cuentas T, Balance de Comprobación).
  4. Estados Financieros NIIF para PYMES (Estado del Resultado Integral con Impuesto de Renta, Estado de Situación Financiera y caso integral).
- **Ejercicios prácticos estilo Mimo:** constructor interactivo de **Asientos de Diario** con cuadre `Debe = Haber` en vivo y fichas táctiles de montos, clasificación de cuentas, ecuación contable, Cuentas T y Estados Financieros.
- **Cómics contables de la vida real:** pestaña dedicada con 4 historietas ilustradas de 4 viñetas protagonizadas por tu mascota y casos reales (ventas al fiado, separación del IVA/IGV, compra de equipo vs. gasto y solicitud de préstamo bancario).
- **Infografías resumen por unidad:** al final de cada una de las 4 unidades se accede a una infografía visual completa que sintetiza fórmulas, gráficos y reglas NIIF para PYMES con tus tasas de impuestos aplicadas.
- **Experiencia nativa Android:** barra de navegación inferior, soporte de botón físico *Atrás*, vibración háptica (`@capacitor/haptics`), barra de estado tematizada (`@capacitor/status-bar`), modo oscuro automático y funcionamiento **100% offline**.

---

## Cómo instalar el APK en tu teléfono Android

### Opción 1: Descargar el APK compilado automáticamente (sin instalar Android Studio)

Este repositorio incluye un flujo de **GitHub Actions** (`.github/workflows/build-android-apk.yml`) que compila el APK automáticamente en cada push a `main`:

1. Abre la pestaña **Actions** de este repositorio en GitHub.
2. Entra a la ejecución más reciente de **Build Android APK**.
3. En la sección **Artifacts**, descarga **`ACCOUNTI-Studio-debug-apk`** y descomprime el `.zip`.
4. Copia `ACCOUNTI-Studio-debug.apk` a tu teléfono Android (o descárgalo directo desde el navegador del teléfono) y tócalo para instalarlo (habilita *Instalar apps desconocidas* si Android lo solicita).

### Opción 2: Compilar localmente con Android Studio

Requisitos: **Node.js 20+**, **Java 21** y **Android Studio**.

```bash
npm install
npm run cap:sync
npm run android:open
```

En Android Studio:
1. Espera a que termine la sincronización de Gradle.
2. Conecta tu teléfono Android con *Depuración USB* activada y presiona **Run (▶)**, o genera el instalador desde **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

---

## Desarrollo local en navegador

```bash
npm install
npm run dev
```

Abre la URL local en Chrome (o en modo dispositivo móvil con DevTools) para probar la app y la PWA.
