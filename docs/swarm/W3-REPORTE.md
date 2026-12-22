# W3 · Reporte (rama `feat/w3-schema`)

## Hecho
`src/survey/**`, TypeScript puro. Se importa desde `schema.ts`, `logic.ts` y `types.ts`; el resto son módulos internos (divididos para mantener commits < 200 líneas).

## Cómo probar
Con las dependencias de W1 (`vite`, `vitest`, `typescript`) instaladas:

    npx vitest run src/survey          # 28 tests OK
    npx tsc -p tsconfig.app.json --noEmit   # sin errores

Se verificó con `package.json` y `tsconfig*` copiados de W1 (sin commitear). En ese momento el `package.json` no tenía `devDependencies`, así que las herramientas se instalaron con `--no-save` (vitest 5.1.2, TypeScript 5).

## Para W4 (UI)
- Las respuestas de selección guardan el `id` de la opción, no el texto. D11 guarda texto libre en `q1`/`q2`.
- `buildSteps(answers)` devuelve `{ steps, total }`: 3 pasos de contexto, ranking, `deep` + `ficha` por dolor, y `closing`. Sin dolores o con D12 son 5 pasos; con 3 dolores, 11.
- `validateStep(step, answers)` devuelve `{ campo: mensaje }`; vacío significa válido. En `deep` y `ficha` los campos son los de `answers.pains[code]`.
- Selección: `toggleRank`, `toggleT1`, `toggleB10`. Visibilidad: `visiblePains`, `showB5`, `showT3`.

## Para W5 (envío) y W1 (modelo)
- `toSubmission(answers, { durationSec, isTest, userAgent, locale })` lanza error si faltan respuestas.
- `pains` sale **ya como string JSON** (AWSJSON no acepta objetos): no volver a aplicar `JSON.stringify`.
- Todos los valores de selección, incluido `b4`, son ids (`b4_validacion`, …). El modelo debe aceptar esos strings.

## Decisiones no explícitas en el documento
- Obligatorios: B1–B10 (B5 solo si se muestra), al menos un dolor o D12, q1/q2 y T1, T2, T4; T3 (rango y destino) si T2 = Sí.
- El texto de «Otro (especificar)» es obligatorio si se elige esa opción.
- El correo es opcional, pero si se escribe debe tener formato válido.
- Al cambiar B4, los dolores que dejan de aplicar se descartan del ranking.
- «destino principal del gasto» y sus opciones van en minúscula, tal como en el documento.

## Pendientes
- Abrir/mergear el PR (Opus).
- En `~/icp-investigation/src/survey` quedó una carpeta vacía tras mover los archivos al worktree; no la borré.
