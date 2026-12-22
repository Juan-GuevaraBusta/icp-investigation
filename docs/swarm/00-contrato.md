# Contrato común del swarm

Repo: `~/icp-investigation` (público, GitHub `Juan-GuevaraBusta/icp-investigation`).
Fuente de verdad de preguntas: `docs/encuesta.txt` (copia literal del docx aprobado). Textos y opciones van LITERALES, en español.

## Stack fijo
- Vite + React 19 + TypeScript strict. Sin Tailwind de plantilla genérica: CSS propio con tokens (`src/styles/tokens.css`).
- AWS Amplify Gen 2 (`@aws-amplify/backend`, `aws-amplify`). Región `us-east-2`, perfil AWS `davidarcer343` (`AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2`).
- DB: Amplify Data → DynamoDB. Modelo `SurveyResponse` con `allow.guest().to(['create'])` únicamente.
- Tests: vitest. Validación: zod.

## Propiedad de archivos (no tocar lo ajeno)
| Worker | Archivos |
|---|---|
| W1 scaffold/backend | `package.json`, configs raíz, `amplify/**`, `src/main.tsx`, `src/amplify.ts`, `amplify.yml` |
| W2 marca | `docs/brand/**`, `src/styles/tokens.css` |
| W3 schema | `src/survey/**` (schema.ts, logic.ts, types.ts, *.test.ts) |
| W4 UI | `src/components/**`, `src/App.tsx`, `src/styles/app.css`, `index.html` |
| W5 envío/docs | `src/submit/**`, `scripts/**`, `README.md` |

## Reglas
- Git: cada worker trabaja en SU worktree y SU rama (`~/icp-wt/<id>` → `feat/<id>-...`). Commit + push a esa rama cada vez que cierres una unidad lógica (≈ <200 líneas por commit; nunca un commit gigante). Solo `git add` de tus archivos. Conventional Commits en español con cuerpo del porqué (ej. `feat(survey): añade reglas de etapa por dolor`). Autor: la identidad git configurada (el usuario); SIN `Co-Authored-By` ni firmas de IA. Nunca push a `main`; Opus revisa y mergea.
- NO borrar datos en DynamoDB ni recursos AWS.
- Al terminar: escribir `docs/swarm/<id>-REPORTE.md` (qué hiciste, cómo probarlo, pendientes) y decir "LISTO <id>".
