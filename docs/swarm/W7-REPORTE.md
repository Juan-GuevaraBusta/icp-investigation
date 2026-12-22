# W7 · REPORTE — Prefijo telefónico

## Qué se hizo

- Módulo `src/survey/phone.ts`: 249 territorios ISO con nombres en español, orden priorizado (Colombia, LATAM, España, EE. UU./Canadá, separador, resto alfabético). Funciones `formatPhone`, `parsePhone`, `allPhoneCountries`.
- Paso «Tus datos»: selector nativo de prefijo + input nacional en `ContactStep.tsx`, estilos en `app.css` (fila flexible, 360 px).
- Validación de contacto: teléfono sigue opcional; si hay valor, 6–14 dígitos en la parte local.
- Tests en `phone.test.ts`, `logic.test.ts` y `App.test.tsx` (envío con México +52).

## Cómo probarlo

1. `npm run dev` → Empezar → «Tus datos».
2. Elegir «México +52», escribir número local; al avanzar el borrador debe guardar `"+52 …"`.
3. `npx tsc -b && npx vitest run && npm run build`.

## Pendientes

- Ninguno para el alcance W7.