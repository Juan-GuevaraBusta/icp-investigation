# W4 · Reporte (rama `feat/w4-ui`)

## Hecho
`src/App.tsx`, `src/components/**`, `src/styles/app.css`, `index.html` y el contrato `docs/design/contrato-ui.md`.
Entrada, contexto, ranking, detalle y ficha por dolor, cierre, gracias, ruta de progreso, autosave con reanudación,
errores inline y estados de envío (enviando, error con reintento, sin conexión, éxito). Las reglas salen de `src/survey`.

## Cómo probar
    npm test
    npm run build
    npm run dev

## Verificado
- `npm test` y `npm run build`: verdes.
- Tests de UI (`src/components/App.test.tsx`, envío simulado): Validación con 1 dolor, Expansión con 3, D12,
  reintento, sin conexión, errores de campo y reanudación.
- En Chrome, dentro de un marco de 360 px: Expansión con 3 dolores, D12 y Validación con 1 dolor hasta el cierre,
  sin desborde horizontal. En escritorio: entrada, primer paso y Enter desde el título. Sin errores en consola.

## Finish gate (anti-ui-slop)
Sin recortes ni solapes observados, foco visible, controles funcionales, textos de preguntas importados del schema.
No verificado: lector de pantalla, móvil físico, `prefers-reduced-motion` en navegador (solo regla CSS).
El MCP de UIZZE no estaba disponible: no se consultaron referencias de pantallas reales.

## Pendientes para integrar
- **El envío real no está probado.** `src/submit/submit.ts` (W5) no existía. `src/components/submitBridge.ts`
  lo carga con `import.meta.glob` si aparece; sin él, «Enviar» muestra error y conserva las respuestas.
  Al mergear W5: cambiar a import estático y hacer un envío de extremo a extremo.
- La UI pasa `{ startedAt, hp }` a `submitSurvey`. No marca `isTest`: un envío de prueba contará como real.
- El borrador en `localStorage` incluye los datos de contacto hasta enviar o «Empezar de nuevo».
- `package-lock.json` aparecía modificado en el worktree (marcas `peer`); no lo commiteé.
