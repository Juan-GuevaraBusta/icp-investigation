# W12 · Quitar la escala T4, la ayuda de B10 y la opción de capital en C1 (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md` (commits pequeños + push a `feat/quitar-t4`, sin Co-Authored-By, nunca push a main).

1. B10: en `src/survey/questions.ts` elimina el `help` "Selecciona hasta dos funciones. Si ejerces varias, elige las que ocupan más tiempo." El límite de 2 se mantiene.
2. T4 ("¿Qué tanto está frenando actualmente este problema a tu negocio?", escala 1–10) se elimina de TODOS los dolores:
   - `src/components/FichaStep.tsx`: quita el bloque de la escala y el import de `T4`. Si el componente de escala queda sin uso, elimínalo junto con su CSS (`/* Escala T4 */` en `app.css`).
   - `src/survey/ficha.ts`: elimina `T4`. `validation.ts`: quita la validación de t4. `submission-schema.ts`, `submission.ts`, `types.ts`: quita `t4`.
   - `src/components/StepScreen.tsx`: el título de la ficha pasa de 'Qué has hecho y cuánto te frena' a 'Qué has hecho'.
   - Tests (`App.test.tsx` usa `radio(/^7$/)`, `logic.test.ts`, `submit.test.ts`, `schema.test.ts`): quita t4 y ajusta.
3. C1 (cierre): elimina la opción "Acceso a capital o financiación" de las opciones de C1 y ajusta tests que la usen.
4. NO toques `amplify/data/resource.ts` ni `scripts/export-csv.mjs` (ya hay respuestas guardadas con t4).
5. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Reporte corto en `docs/swarm/W12-REPORTE.md`, commit y push.
