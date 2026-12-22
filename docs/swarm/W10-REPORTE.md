# W10 · Reporte — botón «Siguiente» translúcido hasta completar la sección

## Qué se hizo

- `useSurvey`: expone `complete` recalculado en cada render con `validateStep`, sin depender de `attempt`.
- `StepScreen`: el botón principal usa `aria-disabled` + clase `button--pending` cuando el paso está incompleto; sigue enfocable y `survey.next()` sigue marcando errores. Se mantiene `disabled` solo para envío (`sending`) y cierre offline.
- `app.css`: estilos `.button--pending` (opacidad 0.35, hover sin cambio de color, `cursor: not-allowed`, transición 200 ms respetando `prefers-reduced-motion`).
- `App.test.tsx`: tres casos nuevos para aria-disabled en «Tu negocio», «Tus datos» y cierre.

## Cómo probarlo

1. `npm run dev` → Empezar → en «Tu negocio» el botón «Siguiente» se ve atenuado; al completar B1–B3 vuelve a opacidad normal.
2. En «Tus datos» el botón está activo desde el inicio.
3. En cierre, «Enviar respuestas» activo sin tocar C1.
4. `npx tsc -b && npx vitest run && npm run build` (52 tests; build requiere `amplify_outputs.json` en raíz).

## Pendientes

- Ninguno para el alcance del brief.