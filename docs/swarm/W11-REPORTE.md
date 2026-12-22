# W11 · Reporte — quitar B6, B8 y B9 del formulario

## Qué se hizo

- Flujo: `context-2` sin `b6`; `context-3` solo `b10`.
- Eliminadas preguntas B6, B8 y B9 de `questions.ts` y del esquema de respuestas/envío (`types.ts`, `submission-schema.ts`, `submission.ts`).
- Título del paso `context-3`: **Tu rol** (`StepScreen.tsx`).
- Limpieza UI (`ContextStep.tsx`) y tests (`App.test.tsx`, `logic.test.ts`, `submit.test.ts`).
- Sin cambios en `amplify/data/resource.ts` ni `scripts/export-csv.mjs` (campos históricos en BD/CSV).

## Cómo probarlo

1. `npm run dev` → tras «Etapa y recursos» el siguiente paso es «Tu rol» con una sola pregunta (funciones B10).
2. Completar encuesta y enviar: no se exigen ni envían `b6`, `b8`, `b9`.
3. `npx tsc -b && npx vitest run && npm run build` (52 tests; build requiere `amplify_outputs.json` en raíz).

## Pendientes

- Ninguno para el alcance del brief.