# W8 · Reporte prefijo compacto

## Qué se hizo

- `ContactStep.tsx`: el `<select>` nativo queda invisible encima de una cara fija (`phone-prefix__face`) que muestra solo el `dial` (ej. `+57`) y un chevron. Las `<option>` siguen con «País +prefijo». `title` y `aria-label` llevan el nombre completo («Prefijo del país: México +52»). Foco visible con `:focus-within` en el label.
- `app.css`: `.phone-prefix` ancho fijo `6rem`; `.phone-row__number` con `flex:1` para que el número use el resto de la fila en ~390 px.
- Test en `App.test.tsx`: tras elegir México, `.phone-prefix__dial` muestra `+52`.

## Cómo probarlo

1. `npm install` (si hace falta).
2. `npm run dev` → Empezar → paso «Tus datos».
3. En viewport ~390 px: el prefijo ocupa poco ancho; cerrado solo se ve `+57` (o el dial elegido) y chevron; al abrir el select, lista completa con nombres.
4. `npx tsc -b && npx vitest run && npm run build` (verde en cierre W8).

## Pendientes

- Ninguno para este alcance. Merge lo hace Opus desde `feat/prefijo-compacto`.