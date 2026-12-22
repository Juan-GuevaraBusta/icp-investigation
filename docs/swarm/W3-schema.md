# W3 · Schema de la encuesta + lógica de ramificación + tests (Claude Sonnet)

Lee `docs/swarm/00-contrato.md` y `docs/encuesta.txt` COMPLETO. Solo tocas `src/survey/**`. Código TS puro, sin React.

1. `src/survey/types.ts` y `src/survey/schema.ts`: todas las preguntas con texto, ayuda y opciones LITERALES del doc (B0 campos, B1–B10, ranking D01–D12, profundización Dxx q1/q2, T1–T4, C1). Cada opción con `id` estable (ej. `b4_validacion`) y `label` literal. Marca `hasOther` donde el doc dice "Otro/Otra (especificar)"; el doc pide añadir «Otro (especificar)» a TODAS las listas de profundización. Cada dolor lleva `stages` (en qué etapas B4 se muestra) y `stageNote` (la condición entre paréntesis, para mostrarla como ayuda). D11 = dos preguntas abiertas. D12 = excluyente sin profundización.
2. `src/survey/logic.ts` (funciones puras):
   - `visiblePains(stage)` según tabla de etapas del doc.
   - `showB5(stage)` = false si Validación.
   - `toggleRank(ranking, code)` máx 3, orden 1-2-3, D12 excluyente (limpia el resto y viceversa).
   - T1: opción «No he realizado ninguna acción» excluyente. `showT3(t2)` solo si "Sí". B10 máx 2.
   - `buildSteps(answers)` → lista de pasos del flujo: contexto (puede dividirse en 2-3 pantallas), ranking, por cada dolor en orden: profundización + ficha T1–T4, cierre (C1 + contacto B0 opcional), y devuelve total para la barra de progreso. Si D12 → salta a cierre.
   - `validateStep(step, answers)` → errores en español. B0 y C1 opcionales; B1 requerido (texto corto ≤160).
   - `toSubmission(answers)` → objeto compatible con el modelo `SurveyResponse` (ver W1-scaffold.md punto 2), con zod schema exportado.
3. Tests vitest `src/survey/*.test.ts`: cada etapa muestra exactamente los dolores correctos; D12 excluyente; tope 3; B5 oculto; T3 condicional; T1 excluyente; número de pasos con 0/1/3 dolores; ninguna lista de profundización sin "Otro". Si aún no existe `package.json` (lo crea W1), escribe los tests y espera a que exista para correr `npx vitest run src/survey`.
4. Reporte `docs/swarm/W3-REPORTE.md` y di "LISTO W3".
