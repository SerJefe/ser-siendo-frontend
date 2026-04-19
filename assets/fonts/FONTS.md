# Fuentes — qué usar y dónde bajar

Todas son **Google Fonts (gratis, libres)**. Para Claude design, descarga los `.ttf` o `.woff2` y súbelos cuando pida "add fonts".

| Fuente | Uso | Pesos mínimos | Descarga |
|---|---|---|---|
| **Inter** | UI + titulares premium/Ser Jefe/Ser Siendo | 400, 500, 600, 700, 900 | https://fonts.google.com/specimen/Inter |
| **Crimson Text** | Subtítulos serif en marketing Ser Siendo | 400, 600, 700 | https://fonts.google.com/specimen/Crimson+Text |
| **DM Sans** | Dashboard operativo | 400, 500, 600 | https://fonts.google.com/specimen/DM+Sans |
| **JetBrains Mono** | Código / métricas dashboard | 400, 500 | https://fonts.google.com/specimen/JetBrains+Mono |

## Para usar en web (CDN)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=Crimson+Text:wght@400;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## Jerarquía recomendada

- H1 hero marketing: `Inter 900` (text-7xl, ~84px)
- H2: `Inter 700` (text-5xl, ~48px)
- H3: `Inter 700` (text-3xl, ~30px)
- Subtítulo serif opcional: `Crimson Text 400 italic`
- Cuerpo: `Inter 400` (16px)
- Cuerpo destacado: `Inter 300 light` (text-xl, 20px)
- Dashboard: `DM Sans 500` (14-16px)
- Números/código: `JetBrains Mono 500`
