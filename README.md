# icp-investigation

Encuesta web de diagnóstico de **dolores de negocio** para emprendedores (ICP). Las respuestas se guardan en AWS para análisis posterior. Textos y opciones siguen `docs/encuesta.txt`.

## Objetivo

Recoger contexto del negocio (bloque B), priorizar hasta tres dolores con profundización (D/T) y cerrar con preferencias de contacto (C), con tiempos de respuesta y metadatos útiles para investigación cualitativa.

## Arquitectura

| Capa | Tecnología |
|------|------------|
| Frontend | Vite 8, React 19, TypeScript strict, CSS con tokens (`src/styles/tokens.css`) |
| Hosting | AWS Amplify Hosting (build `amplify.yml`) |
| API | AWS AppSync (Amplify Data) |
| Base de datos | Amazon DynamoDB, modelo `SurveyResponse` |
| Auth | Cognito + Identity Pool; **invitados solo pueden `create`** (no listar ni leer desde la app pública) |

Flujo de envío: la UI llama a `submitSurvey` (`src/submit/submit.ts`), que valida con Zod (`toSubmission` + `submissionSchema`) y persiste con `generateClient({ authMode: 'identityPool' })`.

## Estructura de carpetas

```
amplify/          Backend Gen 2 (auth, data, sandbox)
src/survey/       Esquema de preguntas, flujo y validación (W3)
src/components/   UI de la encuesta (W4)
src/submit/       Envío a DynamoDB, errores tipados, honeypot
src/styles/       tokens.css (marca) y app.css (layout)
scripts/          export-csv.mjs (exportación administrativa)
docs/encuesta.txt Fuente de verdad de textos
docs/swarm/       Contrato y reportes por worker
exports/          CSV generados (ignorado por git)
```

## Requisitos

- Node.js 22 (Amplify Hosting usa Node 22 en CI)
- npm 10+
- AWS CLI con perfil `davidarcer343` y región **us-east-2**
- CDK bootstrap en la cuenta (ya hecho en el scaffold W1)

## Desarrollo local

```bash
npm install
AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once
npm run dev
```

El sandbox genera `amplify_outputs.json` (no versionado). Sin ese archivo, `src/amplify.ts` no puede conectar con el backend.

```bash
npm test          # vitest (survey + submit)
npm run build     # tsc + vite build
```

## Sandbox y despliegue

**Sandbox** (entorno dev personal, recursos en tu cuenta):

```bash
AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once
```

**Producción / preview**: conectar el repo en Amplify Hosting; el build usa `amplify.yml` (`npm ci`, `npm run build`, artefacto `dist/`). Variables y ramas según la consola de Amplify.

El registro público en Cognito está desactivado (`allowAdminCreateUserOnly` en `amplify/backend.ts`): la encuesta no depende de cuentas de usuario.

## Exportar respuestas a CSV

Solo lectura sobre DynamoDB (credenciales del perfil local):

```bash
node scripts/export-csv.mjs
# Incluir filas de prueba (isTest=true):
node scripts/export-csv.mjs --incluir-pruebas
```

Busca la tabla `SurveyResponse-*`, hace scan paginado y escribe `exports/respuestas-YYYYMMDD.csv` con columnas aplanadas `dolor1_code` … `dolor3_t4`.

## Envío desde la UI

```ts
import { submitSurvey } from './submit/submit';

await submitSurvey(answers, {
  startedAt: Date.now() - elapsedMs, // o timestamp al abrir la encuesta
  hp: honeypotValue,                 // vacío en humanos; si viene relleno, no se envía
  isTest: false,
});
```

Errores: `ValidationError`, `NetworkError`, `ServerError` (mensajes en español). Reintentos con backoff en fallos de red (3 intentos).

## Costes (orientativo)

En fase de investigación con volumen bajo suele caber en **free tier** de Amplify Hosting, AppSync, DynamoDB y Cognito. DynamoDB on-demand cobra por solicitudes y almacenamiento; monitoriza en AWS Cost Explorer si abres la encuesta a mucho tráfico.

## Cómo se construyó (swarm)

Varios workers en worktrees y ramas `feat/w*-…`, merge revisado en `main`:

| Worker | Entrega |
|--------|---------|
| W1 | Scaffold Vite, Amplify Gen 2, modelo `SurveyResponse` |
| W2 | Marca y `tokens.css` |
| W3 | `src/survey/**` (schema, flujo, Zod, tests) |
| W4 | UI React de la encuesta |
| W5 | Envío, export CSV, README, endurecimiento Cognito |

Contrato común: `docs/swarm/00-contrato.md`.

## Licencia

Repositorio privado de investigación; uso según acuerdo del equipo.