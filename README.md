# Ser Siendo · Ser Jefe · Condugas — Frontend / Design System

Carpeta consolidada con la identidad visual de las 3 marcas, pensada para subir a **Claude design** y que genere piezas coherentes.

## Qué hay aquí

```
ser-siendo-frontend/
├── README.md            ← este archivo
├── DESIGN_SYSTEM.md     ← doc completo: paleta, tipo, reglas por marca
├── index.html           ← showcase visual de las 3 marcas
├── tokens.css           ← variables CSS (copia/pega en cualquier proyecto)
├── tailwind.config.js   ← preset Tailwind con los colores
├── assets/
│   ├── logos/
│   │   ├── condugas/    ← logo oficial (PNG)
│   │   ├── ser-jefe/    ← mano + cerebro (PNG)
│   │   └── ser-siendo/  ← (solo texto por ahora)
│   └── fonts/
│       └── FONTS.md     ← qué fuentes usar y dónde bajarlas
```

## Cómo usar esta carpeta

### Con Claude design (web)
Arrastra la carpeta completa al paso "link code from your computer". Claude indexará `tokens.css`, `DESIGN_SYSTEM.md` y los logos para respetar la marca.

### En cualquier proyecto nuevo
1. Copia [tokens.css](./tokens.css) a tu `/styles` o `/app`
2. Copia [tailwind.config.js](./tailwind.config.js) si usas Tailwind
3. Importa los logos desde `assets/logos/`
4. Descarga las fuentes según [assets/fonts/FONTS.md](./assets/fonts/FONTS.md)

## Las 3 marcas en una línea

| Marca | Base | Acento | Tipo titular | Uso |
|---|---|---|---|---|
| **Ser Siendo** | blanco | `#003f5c` navy | Inter Black + Crimson | metodología, consultoría |
| **Ser Jefe** | `#1B3A5C` navy | `#D4B86A` mostaza | Inter Black condensada | contenido IG, carruseles |
| **Condugas** | blanco | `#1E3A8A` + `#F5A623` | Sans bold | ingeniería, servicios públicos |

Detalle completo: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).
