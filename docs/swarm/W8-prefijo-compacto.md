# W8 · Prefijo telefónico compacto (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md`. Worktree `~/icp-wt/w8`, rama `feat/prefijo-compacto`.

Problema: en móvil (390 px) el `<select>` del prefijo en `src/components/ContactStep.tsx` muestra "Puerto Rico +1" y ocupa ~50 % de la fila; el input del número queda estrecho.

Objetivo: cerrado, el selector muestra solo el prefijo (ej. "+57") con un chevron; al abrirlo la lista sigue mostrando "Colombia +57", etc.

1. Implementación: envuelve el `<select>` nativo en un contenedor `position:relative` con un `<span aria-hidden="true">` visible que pinta el `dial` del país elegido + chevron (SVG inline o CSS). El `<select>` va encima, `position:absolute; inset:0; opacity:0; width:100%`, para que el toque abra la lista nativa del sistema. Mantén el label accesible "Prefijo del país" y añade `title`/`aria-label` con el nombre completo del país elegido (ej. "Prefijo del país: Puerto Rico +1"). Estado de foco visible en el contenedor (`:focus-within`) con los tokens existentes.
2. CSS en `src/styles/app.css`: `.phone-prefix` ancho fijo compacto (≈ 5.5–6.5rem, suficiente para "+1 868" si existiera), mismo alto que el input; `.phone-row__number` ocupa el resto (`flex:1`).
3. No cambies la lógica de `src/survey/phone.ts` ni el formato guardado. Los tests existentes (incl. "prefijo compartido (+1)") deben seguir pasando; añade uno que verifique que el texto visible del prefijo es "+52" tras elegir México.
4. `npx tsc -b`, `npx vitest run`, `npm run build` en verde. Commits pequeños + push a `feat/prefijo-compacto`. Reporte en `docs/swarm/W8-REPORTE.md`. No mergees a main.
