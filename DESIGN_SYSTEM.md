# Design System — Ecosistema Ser Siendo

Pack visual para diseñadores de presentaciones y web del ecosistema. **Una sola fuente de verdad**: este archivo + [tokens.css](./tokens.css) + [tailwind.config.js](./tailwind.config.js).

## 0. Árbol de marcas

```
Ser Siendo                    ← paraguas / metodología (consultoría + voz personal)
├── Ser Siendo institucional  ← consultoría, web, metodología, dashboards
└── Ser Jefe                  ← voz personal de Sebastián Sánchez (IG, carruseles, contenido)

BEING CoRe                    ← marca internacional (Consulting + Resulting). EN PULIDO — ver §13.2
                                No usar tokens propios todavía: pedir confirmación antes de aplicar.

Condugas S.A. BIC             ← empresa operativa de servicios públicos (gas, acueducto, alcantarillado)
                                Sebastián Sánchez es gerente. Condugas también es cliente de Ser Siendo,
                                pero las piezas para Condugas SIEMPRE usan identidad Condugas (no mezclar
                                con tokens de Ser Siendo aunque haya relación comercial).
```

**Modos visuales** (transversales, aplican a Ser Siendo y BEING CoRe cuando esté lista):
- **Premium (light)** — web/marketing/presentaciones para clientes
- **Dashboard (dark)** — herramientas operativas internas

---

## 1. Paleta de colores

### Core Ser Siendo (azul + dorado)
```
--ss-primary-900: #0A2240   /* azul marino muy oscuro */
--ss-primary-800: #003f5c   /* azul marino — primary */
--ss-primary-700: #1d4ed8
--ss-primary-600: #2563eb
--ss-primary-500: #3A86FF   /* azul principal brillante */
--ss-primary-100: #e0f2fe
--ss-primary-050: #f0f9ff

--ss-accent:      #ffd60a   /* amarillo dorado (estados web) */
```

### Alletagia (naranja cálido — secundario en Ser Siendo)
```
--al-700: #b45309
--al-600: #d97706
--al-500: #f59e0b   /* naranja dorado */
--al-100: #fde68a
--al-050: #fef3c7
```

### Siendo grayscale (neutros)
```
50:#f8fafc  100:#f1f5f9  200:#e2e8f0  300:#cbd5e1
400:#94a3b8 500:#64748b  600:#475569  700:#334155
800:#1e293b 900:#0f172a
```

### Semántica por estado (los 3 estados de empresa — metodología Ser Siendo)
```
Supervivencia (rojo):    #ef4444 / #dc2626 / #991b1b
Control (azul):          #3b82f6 / #1d4ed8 / #1e40af
Desarrollo (verde):      #22c55e / #16a34a / #15803d
Arquitectura (púrpura):  #a855f7 / #7c3aed / #6d28d9
Advertencia (amarillo):  #eab308 / #ca8a04
```

### Dashboard dark mode (operación)
```
--bg:      #07090d
--bg2:     #0c1017
--bg3:     #111827
--border:  #1e293b
--text:    #e2e8f0
--muted:   #64748b
--cyan:    #06b6d4   /* acento operativo */
```

---

## 2. Tipografía

### Stacks
```css
/* Premium / marketing — Ser Siendo */
--font-sans:   'Inter', system-ui, sans-serif;
--font-serif:  'Crimson Text', 'Instrument Serif', serif;

/* Dashboard / operación */
--font-sans-op: 'DM Sans', system-ui, sans-serif;
--font-mono:    'JetBrains Mono', monospace;

/* Siendo-IA (producto interno) */
--font-app: -apple-system, 'SF Pro Display', 'SF Pro Text', 'Inter', sans-serif;
```

### Pesos
- Inter: 300, 400, 500, 600, 700, 800, 900
- DM Sans: 400, 500, 600
- Crimson Text: 400, 600, 700

### Escala (Tailwind)
```
xs:12  sm:14  base:16  lg:18  xl:20  2xl:24  3xl:30
4xl:36 5xl:48 6xl:60   7xl:84
```

### Jerarquía típica
- H1 hero: `text-7xl font-black` (84px / 900)
- H2: `text-5xl font-bold` (48px)
- H3: `text-3xl font-bold` (30px)
- Cuerpo destacado: `text-xl font-light` (20px / 300)
- Cuerpo: `text-base` (16px / 400)

Ver [assets/fonts/FONTS.md](./assets/fonts/FONTS.md) para descarga e instalación.

---

## 3. Espaciado

- Grid baseline: **8px** (Tailwind estándar)
- Gaps sección: `gap-8` (32px) / `gap-12` (48px)
- Padding contenedor: `px-6 py-20` estándar hero, `px-8 py-32` desktop
- Cards: `p-6` a `p-8`
- Dashboard cards: `14px 16px` o `12px 16px`

---

## 4. Border radius

```
--r-sm:   6px    /* botones, inputs dashboard */
--r-md:   8px    /* rounded-lg — botones premium, cards dashboard */
--r-lg:   12px   /* rounded-xl */
--r-xl:   16px   /* rounded-2xl — Siendo-IA cards */
--r-2xl:  24px   /* rounded-3xl — cards premium */
--r-full: 9999px
```

---

## 5. Shadows

```css
/* Sutiles (app interna) */
--shadow-card:       0 1px 3px rgba(0,0,0,0.04);
--shadow-card-hover: 0 4px 12px rgba(0,0,0,0.06);

/* Premium card hover */
--shadow-premium:    0 25px 50px rgba(0,0,0,0.15);
--shadow-lift:       0 20px 40px rgba(0,0,0,0.10);

/* Tailwind lg */
--shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);

/* Dashboard modal */
--shadow-modal: 0 8px 24px rgba(0,0,0,0.4);
```

---

## 6. Gradientes

### Hero principal (Ser Siendo)
```css
background: linear-gradient(135deg, #003f5c 0%, #3A86FF 50%, #58a4ff 100%);
```

### Hero premium (alternativo, más saturado)
```css
background: linear-gradient(135deg,
  #003f5c 0%, #2f4b7c 25%, #665191 50%,
  #a05195 75%, #d45087 100%);
```

### Metodología (tinte sutil)
```css
background: linear-gradient(135deg,
  rgba(0,63,92,0.05) 0%, rgba(255,214,10,0.05) 100%);
border-left: 4px solid #003f5c;
```

### Dashboard alert
```css
background: linear-gradient(135deg,
  rgba(6,182,212,0.1), rgba(167,139,250,0.1));
```

**Regla:** gradientes siempre `135deg` (diagonal ascendente).

---

## 7. Glassmorphism / Backdrop

```css
--glass-bg:     rgba(255,255,255,0.72);
--glass-blur:   blur(20px);
--glass-border: rgba(0,0,0,0.04);

/* Nav premium */
backdrop-filter: blur(20px);
background: rgba(255,255,255,0.95);
border-bottom: 1px solid rgba(0,0,0,0.05);

/* Nav dashboard */
backdrop-filter: blur(12px);
```

---

## 8. Animaciones

### Keyframes
```css
@keyframes float {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-20px); }
}
@keyframes fadeUp {
  from { opacity:0; transform: translateY(30px); }
  to   { opacity:1; transform: translateY(0); }
}
@keyframes slideIn {
  from { opacity:0; transform: translateX(-30px); }
  to   { opacity:1; transform: translateX(0); }
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}
```

### Transiciones
- Default: `transition: all 0.3s ease`
- Cards premium: `all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)`
- Hover lift: `transform: translateY(-8px)`
- Hover scale: `scale(1.05)`

---

## 9. Scrollbar

```css
/* Light (casi invisible) */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.12);
  border-radius: 10px;
}

/* Premium */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #f1f5f9; }
::-webkit-scrollbar-thumb {
  background: #64748b;
  border-radius: 4px;
}
```

---

## 10. Breakpoints (Tailwind)

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

---

## 11. Reglas de uso por marca

| Marca / contexto | Base | Acento | Tipo titular | Modo |
|---|---|---|---|---|
| **Ser Siendo institucional** | `#003f5c` navy | `#ffd60a` / `#3A86FF` | Inter Black + Crimson | Light |
| **Ser Jefe** (voz personal) | `#1B3A5C` navy profundo | `#D4B86A` dorado mostaza | Inter Black condensada | Light |
| **BEING CoRe** | ⏳ pendiente | ⏳ pendiente | ⏳ pendiente | ⏳ pendiente |
| **Condugas S.A. BIC** | blanco | `#1E3A8A` navy + `#F5A623` naranja | Sans bold | Light/mixto |
| Dashboard operativo | `#07090d` | `#06b6d4` cyan | DM Sans + JetBrains | Dark |
| Siendo-IA (app interna) | `#F5F5F7` | `#007AFF` | SF Pro | Light, glass |

---

## 12. Principios

1. **Gradientes 135°** — diagonal ascendente, nunca horizontales.
2. **Hover lift** — `translateY(-8px)` + shadow amplificada.
3. **Tipografía en contraste** — hero `font-black` junto a subhead `font-light`.
4. **Estado visual = color** — rojo supervivencia, azul control, verde desarrollo, púrpura arquitectura.
5. **Glass sobre imágenes/color**, sombras sutiles sobre blanco.
6. **Radios generosos** (24px) en cards marketing, conservadores (8px) en controles.

---

## 13. Identidad visual por marca

### 13.1 Ser Siendo (paraguas)

#### 13.1.a Ser Siendo institucional — tratamiento tipográfico

**Decisión actual:** Ser Siendo **no usa isotipo gráfico**. Solo tratamiento tipográfico. El triskele celta de designs antiguos queda fuera de uso hasta nueva decisión de marca.

**Wordmark oficial:**
```
SER SIENDO
```
- Fuente: **Inter Black (900)**
- Color: `#003f5c` navy sobre fondo claro, o blanco sobre navy
- Variantes válidas: `SER SIENDO` (institucional), `Ser Siendo` (editorial), `ser.siendo` (digital)

**Concepto:** el nombre expresa el movimiento **ser (estado) → siendo (proceso)**. Identidad filosófica antes que gráfica.

**Sub-líneas operativas** (mismo libro de marca, mismas paletas y tipos):
- **Ser Siendo Consulting** — consultoría, diagnósticos, metodología.
- **Ser Siendo Resulting** — implementación operativa, resultados, ERP/Odoo.

Estas dos sub-líneas **no tienen identidad visual propia separada**. Se diferencian por contexto y bajada de texto, no por color o tipografía. (Cuando madure **BEING CoRe** §13.2, será la versión internacional unificada de ambas.)

#### 13.1.b Ser Jefe — voz personal de Sebastián Sánchez

Submarca personal dentro del paraguas Ser Siendo. **Mismo dueño, distinto canal:** Ser Siendo habla institucional; Ser Jefe habla en primera persona.

**Handle:** `@ser.jefe_SebastiánSánchez`
**Tagline oficial:** `DESMITIFICANDO Y DANDO VALOR AL JEFE`
**Autoría:** `SER JEFE X SEBASTIÁN SÁNCHEZ` (o `SER.JEFE X SEBASTIÁN SÁNCHEZ`)

**Paleta real (Canva — más terrosa que el CSS):**
```
--sj-bg-deep:   #1B3A5C   /* azul marino profundo con tinte */
--sj-bg-mid:    #234668   /* variante central (gradiente sutil) */
--sj-gold:      #D4B86A   /* dorado mostaza cálido (NO amarillo puro) */
--sj-ink:       #0E2238   /* texto oscuro sobre gold */
```

**Diferencia importante vs. CSS web:** los designs de Canva usan un **dorado mostaza/terroso** (`#D4B86A` aprox), no el `#ffd60a` saturado del código. Para piezas de marketing respeta el mostaza; el amarillo puro queda para hovers/estados en web.

**Elementos gráficos recurrentes:**
- Mano dorada (palma impresa) como símbolo central
- Cerebro ilustrado (ref. pensamiento / metodología)
- Fondos planos azul marino con gradiente vertical sutil

**Tipo:** Sans-serif bold condensada para títulos (Inter Black o Montserrat Black), title-case o UPPERCASE con letter-spacing amplio para taglines.

---

### 13.2 BEING CoRe — marca internacional (EN PULIDO)

> ⚠️ **Identidad en construcción.** No improvisar tokens, logos ni paleta. Pedir alineación antes de aplicar a piezas finales.

**Concepto:** versión internacional unificada de **Ser Siendo Consulting + Resulting**. El nombre comprime ambas (`Co + Re`) en una sola marca pensada para mercado fuera de Colombia.

**Estado al 2026-04-19:**
- Nombre confirmado: **BEING CoRe** (capitalización así, "Co" y "Re" juntos en mayúsculas iniciales).
- Paleta, tipografía y logo: **pendientes**. No usar derivados directos de Ser Siendo sin confirmación; la idea es que tenga identidad propia internacional, no traducción literal.
- Brief, brand kit y assets: a definir.

**Para diseñadores:** si una pieza requiere BEING CoRe, parar y pedir el brief actualizado. No reciclar tokens de Ser Siendo "por mientras".

---

### 13.3 Condugas S.A. BIC — Ingeniería

**Razón social:** `Condugas S.A. BIC` (BIC = Beneficio e Interés Colectivo)
**Fundación:** 2002 · **Operación:** Santander · Antioquia · Valle del Cauca · Perú
**Web:** `condugas.com.co` · **Comercial:** `comercial@condugas.com.co` · `+57 350 388 8953` · `+57 (604) 322 1442 ext 103`

**Isotipo:** llama dual estilizada (gota de gas) — dos trazos que se entrelazan.
```
llama-izq:   azul marino    #1E3A8A aprox (gas natural)
llama-der:   naranja        #F5A623 aprox (combustión)
contorno:    amarillo dorado #F5C518 aprox (envolvente circular)
```

**Wordmark:** `CONDUGAS S.A.` en sans-serif bold azul marino `#1E3A8A`.
**Submarca:** `INGENIERÍA` en sans-serif light azul medio, letter-spacing amplio (~0.25em), alineada al ancho del wordmark.

**Tagline (EN/ES):** "your strategic partner in the development of public service infrastructure" / "socio estratégico en infraestructura de servicios públicos".

**Misión:** construir el futuro de los países mediante redes eficientes, seguras y sostenibles de servicios públicos — **gas natural, acueducto, alcantarillado**.

**Certificaciones visuales:** ISO ambiental · ISO calidad · ISO seguridad y salud · sello BIC.

**Paleta Condugas consolidada:**
```
--cg-navy:    #1E3A8A   /* azul primario */
--cg-orange:  #F5A623   /* naranja secundario */
--cg-gold:    #F5C518   /* contorno dorado */
--cg-ink:     #0E2238   /* texto oscuro */
--cg-paper:   #FFFFFF
```

---

### 13.4 Matriz cruzada (aplicación rápida por pieza)

| Pieza | Marca | Base | Tipo titular | Acento | Logo |
|---|---|---|---|---|---|
| Post IG `@ser.jefe` | Ser Jefe | `#1B3A5C` | Inter Black | `#D4B86A` | mano dorada |
| Carrusel serio Ser Jefe | Ser Jefe | navy gradient | sans condensada | mostaza + blanco | cerebro / mano |
| Web Ser Siendo (consulting) | Ser Siendo | blanco | Inter Black + Crimson | `#003f5c` / `#ffd60a` | wordmark |
| Presentación cliente Resulting | Ser Siendo | blanco | Inter Black | `#003f5c` | wordmark |
| Cualquier pieza BEING CoRe | BEING CoRe | ⏳ | ⏳ | ⏳ | ⏳ pedir brief |
| Brochure Condugas | Condugas | blanco | sans bold navy | naranja `#F5A623` | llama dual |
| Dashboard operativo | interno | `#07090d` | DM Sans | cyan `#06b6d4` | n/a |

---

### 13.5 Brand kits Canva

| Brand kit | ID | Nombre |
|---|---|---|
| Ser Siendo (principal) | `kAEwRVe6NaE` | — |
| Condugas | `kAGQBbNMZ7Y` | `Condugas Sa` |
| Ser Jefe | `kAGnKVQJcGk` | `SER JEFE` |
| BEING CoRe | — | (no creado, pendiente) |

### 13.6 Piezas Canva de referencia

- **Ser Siendo logo:** [canva.com/d/HPgNd3G205c1sVs](https://www.canva.com/d/HPgNd3G205c1sVs)
- **@ser.jefe identidad:** [canva.com/d/W4qN0e-s0pgyH8F](https://www.canva.com/d/W4qN0e-s0pgyH8F)
- **EL JEFE CON SENTIDO** (24 pgs, flagship): [canva.com/d/6PQTwb3G8litW4g](https://www.canva.com/d/6PQTwb3G8litW4g)
- **Carrusel SERJEFE:** [canva.com/d/sgVseCaCCR6jUai](https://www.canva.com/d/sgVseCaCCR6jUai)
- **About Condugas** (16 pgs brand book): [canva.com/d/S0Rf3oI-0WUfcXO](https://www.canva.com/d/S0Rf3oI-0WUfcXO)
- **CONDUGAS isotipo:** [canva.com/d/2ohdl5penkv-OrK](https://www.canva.com/d/2ohdl5penkv-OrK)
- **Brochure Condugas CL:** [canva.com/d/t2kom8VG8ya9j77](https://www.canva.com/d/t2kom8VG8ya9j77)

---

## Fuentes técnicas (referencia para devs)

- [Siendo-IA/frontend/src/app/globals.css](../Siendo-IA/frontend/src/app/globals.css) — tokens producto interno
- [github.com/SerJefe/siendo-apps/siendo-premium.html](https://github.com/SerJefe/siendo-apps/blob/main/siendo-premium.html) — premium web Ser Siendo
- [github.com/SerJefe/siendo-apps/dashboard.html](https://github.com/SerJefe/siendo-apps/blob/main/dashboard.html) — dashboard dark
- [github.com/SerJefe/Guias_seguidores/ser_siendo.html](https://github.com/SerJefe/Guias_seguidores/blob/main/ser_siendo.html) — landing metodología
