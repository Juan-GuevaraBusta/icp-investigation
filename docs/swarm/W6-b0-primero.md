# W6 · Datos personales (B0) como primer paso (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md`. Worktree `~/icp-wt/b0`, rama `feat/b0-primero`.

Pedido del usuario: la información personal (B0: nombre, negocio, ciudad y país, correo, teléfono/WhatsApp) debe ir PRIMERO, justo después de pulsar "Empezar", antes de B1.

1. `src/survey/flow.ts`: añade un paso nuevo al inicio de `buildSteps`, p. ej. `{ id: 'contact', kind: 'contact' }` (añade el kind en `types.ts`). El paso `closing` queda solo con C1 (opcional). Los campos B0 siguen siendo OPCIONALES (el doc dice "voluntarios"); el correo, si se escribe, debe ser válido (mueve esa validación de `validation.ts` al paso nuevo).
2. UI: crea `src/components/ContactStep.tsx` reutilizando los campos que hoy están en `ClosingStep.tsx` (y el honeypot, que puede quedarse en el cierre). Título sugerido: "Tus datos" con ayuda "Opcionales. Nos sirven para hacerte seguimiento." Quita B0 de `ClosingStep.tsx`. Conecta el kind nuevo en `StepScreen.tsx` y en `ProgressRail.tsx` (cuenta dentro de la sección "Contexto").
3. `src/components/Intro.tsx`: cambia "Los datos de contacto son opcionales y se piden al final." por "Primero te pedimos tus datos de contacto (opcionales)."
4. Actualiza tests: `src/survey/logic.test.ts` (totales de pasos +1: 6 sin dolores, 12 con tres) y `src/components/App.test.tsx` (los flujos deben pasar por el paso de contacto; añade un test que verifique que el primer paso tras "Empezar" es "Tus datos" y que se puede avanzar con todo vacío).
5. `npx tsc -b`, `npx vitest run` y `npm run build` en verde. Commits pequeños + push a `feat/b0-primero`. Reporte en `docs/swarm/W6-REPORTE.md`. No mergees a main.
