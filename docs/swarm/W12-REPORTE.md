# W12 · REPORTE

## Qué se hizo

- **B10**: eliminado el texto de ayuda; `maxSelections: 2` sin cambios.
- **T4**: retirada la escala 1–10 del flujo (UI, validación, tipos, envío y tests). Eliminados `ScaleInput.tsx` y estilos `.scale` en `app.css`. Título de ficha: «Qué has hecho».
- **C1**: eliminada la opción «Acceso a capital o financiación» (`c1_capital`).
- Sin cambios en `amplify/data/resource.ts` ni `scripts/export-csv.mjs` (datos históricos con `t4`).

## Cómo probarlo

```bash
# Requiere amplify_outputs.json en la raíz (sandbox Amplify)
npx tsc -b && npx vitest run && npm run build
```

Recorrido manual: por dolor, la ficha ya no muestra la escala; B10 sin ayuda debajo; en cierre no aparece capital/financiación.

## Verificación

- `tsc -b`, `vitest run` (52 tests) y `npm run build` en verde.

## Pendientes

- Actualizar `docs/encuesta.txt` y documentación de diseño cuando el documento aprobado refleje estos cambios (fuera de alcance W12).