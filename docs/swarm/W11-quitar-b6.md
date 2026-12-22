# W11 · Quitar las preguntas B6, B8 y B9 (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md` (commits pequeños + push a `feat/quitar-b6`, sin Co-Authored-By, nunca push a main).

Se eliminan del formulario: B6 "¿Cómo describirías la liquidez actual del negocio?", B8 "¿Cuántos años de experiencia tienes como emprendedor?" y B9 "¿Cuál es tu posición principal en este negocio?" (incluido su campo b9Other). El paso context-3 queda solo con B10 y su título en `src/components/StepScreen.tsx` (CONTEXT_TITLES) pasa de "Tu experiencia y tu rol" a "Tu rol".

1. `src/survey/flow.ts`: quita `'b6'` de context-2 y `'b8'`, `'b9'` de context-3.
2. `src/survey/questions.ts`: elimina las constantes `B6`, `B8`, `B9` y sácala de `CONTEXT_QUESTIONS`. Quita cualquier export/uso restante (`grep -rnE "\b[Bb](6|8|9)" src`), incluida la validación de b9Other en `validation.ts`.
3. `src/survey/submission-schema.ts`: elimina `b6`, `b8`, `b9`, `b9Other`. Igual en `submission.ts` y `types.ts`.
4. Tests: quita los `pick('b6_…'|'b8_…'|'b9_…')` y los `b6/b8/b9:` de los fixtures (`App.test.tsx`, `logic.test.ts`, `submit.test.ts`), y actualiza los `questionIds` esperados y el título 'Tu rol'.
5. NO toques `amplify/data/resource.ts` ni `scripts/export-csv.mjs`: el campo se queda opcional en el modelo porque ya hay respuestas guardadas con esos datos.
6. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Reporte corto en `docs/swarm/W11-REPORTE.md`, commit y push.
