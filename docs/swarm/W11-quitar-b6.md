# W11 · Quitar la pregunta B6 (liquidez) (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md` (commits pequeños + push a `feat/quitar-b6`, sin Co-Authored-By, nunca push a main).

La pregunta "¿Cómo describirías la liquidez actual del negocio?" (B6) se elimina del formulario.

1. `src/survey/flow.ts`: quita `'b6'` de los `questionIds` de context-2.
2. `src/survey/questions.ts`: elimina la constante `B6` y sácala de `CONTEXT_QUESTIONS`. Quita cualquier export/uso restante (`grep -rn "B6\|b6" src`).
3. `src/survey/submission-schema.ts`: elimina `b6`. `src/survey/submission.ts`: deja de enviar `b6`. `src/survey/types.ts`: elimina `b6`.
4. Tests: quita los `pick('b6_...')` y los `b6:` de los fixtures (`App.test.tsx`, `logic.test.ts`, `submit.test.ts`), y actualiza el `toMatchObject({ questionIds: ['b4', 'b7'] })` correspondiente.
5. NO toques `amplify/data/resource.ts` ni `scripts/export-csv.mjs`: el campo se queda opcional en el modelo porque ya hay respuestas guardadas con B6.
6. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Reporte corto en `docs/swarm/W11-REPORTE.md`, commit y push.
