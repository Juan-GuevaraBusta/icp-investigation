# W10 · "Siguiente" translúcido hasta completar la sección (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md` (commits pequeños + push a tu rama `feat/siguiente-inactivo`, sin Co-Authored-By, nunca push a main). Solo tocas `src/components/useSurvey.ts`, `src/components/StepScreen.tsx`, `src/styles/app.css`, `src/components/App.test.tsx`.

1. En `useSurvey.ts` expón `complete: boolean` = `Object.keys(validateStep(step, answers)).length === 0` (se recalcula en cada render, sin depender de `attempt`).
2. En `StepScreen.tsx`, el botón principal (Siguiente / Enviar respuestas) lleva `aria-disabled={!complete || undefined}` y la clase `button--pending` cuando `!complete`. NO uses `disabled` para esto (debe seguir siendo enfocable). Al pulsarlo incompleto no avanza: se mantiene el comportamiento actual de `survey.next()` que marca los errores. Conserva el `disabled` existente para `sending` y offline.
3. CSS `.button--pending`: opacidad ~0.35, sin cambio de color al hover, `cursor: not-allowed`; transición de opacidad ≤200 ms al activarse, desactivada con `prefers-reduced-motion: reduce`.
4. Tests: (a) en "Tu negocio" vacío el botón Siguiente tiene `aria-disabled="true"` y tras rellenar B1, B2 y B3 deja de tenerlo; (b) en "Tus datos" (todo opcional) está activo desde el inicio; (c) en el cierre "Enviar respuestas" está activo sin responder C1. Los tests existentes deben seguir pasando.
5. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Reporte corto en `docs/swarm/W10-REPORTE.md`, commit y push.
