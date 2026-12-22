# W9 · Reporte — Cierre con subtítulo opcional

## Qué se hizo

- Paso `closing`: `<h1>` solo «Cierre»; subtítulo `Opcional. Puedes enviar sin responder.` en `<p className="help">` bajo el título (mismo patrón que contacto).
- Tests que esperaban `Cierre (opcional)` actualizados a `Cierre`.
- Test E2E: cierre sin elegir C1 → envío OK y `c1` undefined en el payload.

## Cómo probarlo

1. `npm run dev` → llegar al cierre: título «Cierre» y texto de ayuda debajo; enviar sin marcar C1.
2. `npx tsc -b && npx vitest run && npm run build` (requiere `amplify_outputs.json` en la raíz, generado por sandbox).

## Pendientes

- Ninguno.