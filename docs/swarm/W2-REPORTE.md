# Reporte W2 · Marca 30X

## Qué se hizo
1. **Extracción real de `https://30x.com`** (y subpáginas `/programas`, `/nosotros`, `/diagnostico-30x`) mediante `curl -sL` y análisis de `<style>` (1,326 líneas concatenadas) + estilos inline de componentes Framer.
2. **Documentación de identidad visual** en `docs/brand/30x-brand.md`:
   - Paleta con valores hex, frecuencias de aparición, tokens originales de Framer y roles (acento lima eléctrico `#e9ff7b` / `#ebff6f`, fondos dark-first `#000000` / `#0a0a0a` / `#141414` / `#1c1c1c`, bloques claros `#fafafa` / `#f7f5f2`).
   - Tipografías (`Inter Display` y `Inter Variable`, con equivalentes gratuitos en Google Fonts: `Inter Tight` + `Inter`).
   - Geometría (`8px` squircle en botones, `12px`–`18px` en tarjetas, `9999px` en pills), sombras y rasgos distintivos.
   - Evidencia exacta con URLs y líneas del CSS extraído, marcando explícitamente como `inferido` cualquier token semántico de formulario no explícito en la web.
3. **Tokens CSS** en `src/styles/tokens.css`:
   - Define `:root` con `--color-*`, `--font-display`, `--font-body`, `--radius-*`, `--space-*`, `--shadow-*`, `--ease-out`, `--dur-fast: 180ms`, `--dur-base: 280ms`.
   - Verificación de contraste WCAG AA documentada en cabecera (todos los pares principales superan `7.1:1`, y el error `#ff5c5c` supera `6.0:1` sobre `#0a0a0a` y `#141414`).

## Cómo probarlo
- Revisar `docs/brand/30x-brand.md` y `src/styles/tokens.css`.
- Verificar que todos los tokens requeridos están presentes en `:root` dentro de `src/styles/tokens.css` y que al importarlo en `src/styles/app.css` o `src/main.tsx` no hay errores de sintaxis CSS.

## Pendientes / Notas para W4
- Cargar Google Fonts `Inter` (400, 500, 600, 700) e `Inter Tight` (600, 700) en `index.html` para que `--font-display` y `--font-body` rendericen fielmente la identidad de 30X.
