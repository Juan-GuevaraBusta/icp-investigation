# W6 · Reporte — B0 primero

## Qué se hizo

- Nuevo paso `contact` al inicio de `buildSteps` (antes de contexto B1–B10).
- Kind `contact` en `types.ts`; validación de correo movida de `closing` al paso de contacto (campos B0 siguen opcionales).
- `ContactStep.tsx` con los campos B0; `ClosingStep.tsx` solo C1 + honeypot.
- `StepScreen`, `ProgressRail` (sección Contexto incluye contacto), `Intro` y `useSurvey` (arranque en `contact` al pulsar Empezar).
- Tests: totales 6 / 8 / 12 pasos; flujo E2E pasa por contacto; test de primer paso vacío.

## Cómo probarlo

1. `npm run dev` → Empezar → título «Tus datos», Siguiente sin rellenar → «Tu negocio».
2. Completar encuesta: cierre solo muestra C1, sin campos de contacto.
3. En contacto, correo `foo` → error al avanzar; vacío o válido → ok.
4. `npx tsc -b && npx vitest run && npm run build`.

## Pendientes

- Borradores guardados antes de este cambio pueden tener `stepId` antiguo (`context-1`); reanudar salta contacto hasta «Empezar de nuevo». Aceptable para preview; migración de `stepId` si hace falta en prod.