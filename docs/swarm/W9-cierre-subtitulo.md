# W9 · Cierre: "opcional" como subtítulo (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md` (regla git: commits pequeños + push a tu rama, sin Co-Authored-By). Solo tocas `src/components/StepScreen.tsx`, `src/components/App.test.tsx` y, si hace falta, `src/styles/app.css`.

1. En `StepScreen.tsx`, `title()` devuelve para `closing` heading `'Cierre'` y un nuevo campo `subtitle: 'Opcional. Puedes enviar sin responder.'`. Renderiza el subtítulo bajo el `<h1>` como `<p className="help">` (reutiliza la clase existente, como en ContactStep).
2. Actualiza los tests que esperan `'Cierre (opcional)'` para que esperen `'Cierre'`.
3. Añade un test: llegar al cierre sin elegir nada en C1, pulsar "Enviar respuestas" y comprobar que se envía (`quedó enviado`) con `c1` undefined.
4. `npx tsc -b`, `npx vitest run` y `npm run build` en verde. Escribe un reporte corto en `docs/swarm/W9-REPORTE.md`, haz commit y push a `feat/cierre-subtitulo`. No hagas push a main.
