# W4 · Interfaz del formulario (Claude Sonnet)

Lee `docs/swarm/00-contrato.md`, `docs/encuesta.txt`, `docs/brand/30x-brand.md`, `src/styles/tokens.css`, `src/survey/**` (schema y lógica de W3: NO los dupliques, impórtalos) y los reportes W1/W2/W3.

**Usa la skill `anti-ui-slop`** (invócala con la herramienta Skill antes de escribir UI): contrato de diseño, referencias de pantallas reales de formularios/encuestas por pasos, cobertura de estados y finish gate. Guarda el contrato en `docs/design/contrato-ui.md`.

## Qué construir (`src/App.tsx`, `src/components/**`, `src/styles/app.css`, `index.html`)
- Pantalla de entrada breve: qué es, ~5 minutos, datos de contacto opcionales y al final. Botón empezar.
- Flujo por pasos usando `buildSteps`/`validateStep` de `src/survey/logic.ts`:
  1. Contexto (B1–B10 en 2-3 pantallas, B5 condicional por etapa).
  2. Ranking de dolores: lista filtrada por etapa; al tocar asigna 1, 2, 3 (badge numerado), tocar de nuevo quita y reordena; D12 excluyente; muestra `stageNote` como ayuda corta. D11 pide texto.
  3. Por cada dolor en orden: cabecera "Dolor 1 de 3 · <nombre>", q1 y q2 (selección única + Otro con input), luego ficha compacta T1–T4 (T1 multiselección con excluyente, T2, T3 rango + destino solo si Sí, T4 escala 1-10 con extremos rotulados).
  4. Cierre: C1 opcional + B0 contacto opcional.
  5. Gracias.
- **Animación de avance (requisito clave)**: barra/ruta de progreso arriba con las secciones (Contexto · Dolores · Detalle · Cierre) que se rellena con transición ≤300 ms (motion o CSS), contador "Paso X de N" que se recalcula según los dolores elegidos, y transición corta de entrada entre pasos (slide/fade 8-12 px). Microanimación al asignar número en el ranking. Respeta `prefers-reduced-motion`.
- Botones Atrás / Siguiente; Enter avanza; foco al título de cada paso; errores inline en español; autosave en `localStorage` con opción de reanudar.
- Envío: llama a `submitSurvey(answers)` de `src/submit/submit.ts` (lo hace W5; si aún no existe, crea solo la interfaz `export async function submitSurvey(a): Promise<void>` NO, espera/usa un import y deja TODO). Estados: enviando, éxito, error con reintentar, offline.
- Mobile-first (360 px) y desktop centrado; tokens de 30X; sin estética genérica (sin gradientes morados, sin tarjetas iguales en grid, sin emojis decorativos).

## Verificación
`npm run build` y `npm test` verdes. Levanta `npm run dev` y recorre el flujo completo (etapa Validación con 1 dolor, Expansión con 3 dolores, D12). Pasa el finish gate de anti-ui-slop y deja el resultado en `docs/swarm/W4-REPORTE.md`. Di "LISTO W4".
