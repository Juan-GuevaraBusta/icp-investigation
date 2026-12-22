# W7 · Selector de país para el prefijo telefónico (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md`. Worktree `~/icp-wt/tel`, rama `feat/prefijo-telefono`.

Pedido del usuario: en el campo "Teléfono o WhatsApp" (paso "Tus datos", `src/components/ContactStep.tsx`) la persona debe poder elegir el país del prefijo.

1. `src/survey/phone.ts` (TS puro): lista de países `{ iso, name, dial }` en español. Orden: Colombia primero (por defecto, +57); luego resto de Latinoamérica alfabético (México, Argentina, Chile, Perú, Ecuador, Venezuela, Uruguay, Paraguay, Bolivia, Costa Rica, Panamá, Guatemala, Honduras, El Salvador, Nicaragua, República Dominicana, Cuba, Puerto Rico, Brasil); luego España y Estados Unidos/Canadá (+1); luego un separador y el resto de países del mundo alfabético (lista completa ISO con prefijos correctos). Funciones: `formatPhone(iso, local)` → `"+57 3001234567"` (solo dígitos en la parte local; vacío si local vacío) y `parsePhone(value)` → `{ iso, local }` para reanudar desde el borrador (por defecto CO).
2. UI: en `ContactStep.tsx`, un `<select>` nativo accesible (label "Prefijo del país", visible como "Colombia +57") pegado al input del número (`inputMode="tel"`, `autoComplete="tel-national"`). Estilo con los tokens existentes, mismo alto que el input, mobile-first (en 360 px no se rompe). Sin emojis de banderas. El valor guardado en `answers.phone` es `formatPhone(...)`.
3. Validación (`src/survey/validation.ts`, caso `contact`): sigue siendo opcional; si se escribe número, la parte local debe tener entre 6 y 14 dígitos → si no, "Escribe un número válido.".
4. Tests: `src/survey/phone.test.ts` (Colombia por defecto, formato, parse ida y vuelta, todos los dial empiezan por + y no hay ISO duplicados) y un caso en `src/components/App.test.tsx` (elegir México y escribir número → se envía `"+52 ..."`).
5. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Commits pequeños + push a `feat/prefijo-telefono`. Reporte en `docs/swarm/W7-REPORTE.md`. No mergees a main.
