# Design System — Ecosistema Ser Siendo

Pack visual único para diseñadores gráficos y de web. Una sola fuente de verdad para presentaciones, web y materiales de cliente.

## Marcas cubiertas

```
Ser Siendo                ← consultoría + voz personal "Ser Jefe"
BEING CoRe                ← marca internacional (Consulting + Resulting) — EN PULIDO
Condugas S.A. BIC         ← empresa operativa (servicios públicos)
```

Detalles, paletas y reglas: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Qué hay aquí

```
ser-siendo-frontend/
├── README.md            ← este archivo
├── DESIGN_SYSTEM.md     ← doc maestro: paleta, tipo, reglas por marca
├── index.html           ← showcase visual (preview en navegador)
├── tokens.css           ← variables CSS (copia/pega en cualquier proyecto)
├── tailwind.config.js   ← preset Tailwind con los colores
├── assets/
│   ├── logos/
│   │   ├── condugas/    ← logo oficial (PNG)
│   │   ├── ser-jefe/    ← mano + cerebro (PNG)
│   │   └── ser-siendo/  ← (solo wordmark tipográfico)
│   └── fonts/
│       └── FONTS.md     ← qué fuentes usar y dónde bajarlas
```

## Cómo usar esta carpeta

### Para diseñadores (Canva, Figma, Illustrator)
1. Abrí [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) y revisá la sección **§13 Identidad visual por marca** de la marca que vayas a usar.
2. Copiá los hex de la paleta directamente al panel de colores de tu herramienta.
3. Para tipografías, descargá según [assets/fonts/FONTS.md](./assets/fonts/FONTS.md) (todas son Google Fonts gratis).
4. Logos en `assets/logos/<marca>/`.
5. **Si la pieza es de BEING CoRe**: parar y pedir brief — la marca está en pulido.

### Para devs / Claude design (web)
Arrastrá la carpeta completa al paso "link code from your computer". Claude indexará `tokens.css`, `DESIGN_SYSTEM.md` y los logos para respetar la marca.

### En cualquier proyecto nuevo de código
1. Copiá [tokens.css](./tokens.css) a tu `/styles` o `/app`.
2. Copiá [tailwind.config.js](./tailwind.config.js) si usás Tailwind.
3. Importá los logos desde `assets/logos/`.

## Las marcas en una línea

| Marca | Base | Acento | Tipo titular | Uso principal |
|---|---|---|---|---|
| **Ser Siendo** institucional | blanco | `#003f5c` navy | Inter Black + Crimson | metodología, consultoría, web |
| **Ser Jefe** (voz personal) | `#1B3A5C` navy | `#D4B86A` mostaza | Inter Black condensada | contenido IG, carruseles |
| **BEING CoRe** | ⏳ pendiente | ⏳ pendiente | ⏳ pendiente | internacional (en pulido) |
| **Condugas** | blanco | `#1E3A8A` + `#F5A623` | Sans bold | ingeniería, servicios públicos |

## Notas importantes

- **Ser Siendo Consulting** y **Ser Siendo Resulting** son sub-líneas operativas, **no marcas separadas**. Usan misma identidad visual; se diferencian solo por bajada de texto.
- **Ser Jefe** es voz personal de Sebastián Sánchez bajo el paraguas Ser Siendo. Mismo dueño, distinto canal.
- **Condugas** es cliente de Ser Siendo Y Sebastián es su gerente (rol interno) — las dos cosas a la vez. Pero **las piezas para Condugas siempre se diseñan con identidad Condugas**, no con la de Ser Siendo. Las marcas no se funden por la relación comercial.
- Source of truth de este design system es **este repo**. Si encontrás otra copia (en `SIENDO/metodologia/` o donde sea), está desactualizada.
