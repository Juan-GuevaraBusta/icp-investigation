# W5 · Envío a DynamoDB, exportación y README (Cursor composer-2.5)

Lee `docs/swarm/00-contrato.md`, `amplify/data/resource.ts`, `src/survey/logic.ts` (usa `toSubmission` y su zod schema) y los reportes W1/W3. Solo tocas `src/submit/**`, `scripts/**`, `README.md`.

1. `src/submit/submit.ts`: `export async function submitSurvey(answers, meta:{startedAt:number}): Promise<{id:string}>` → `toSubmission` + validación zod + `generateClient<Schema>({authMode:'identityPool'}).models.SurveyResponse.create(...)`. Añade durationSec, userAgent, locale. Reintento con backoff (3 intentos) en errores de red; errores tipados (`ValidationError`, `NetworkError`, `ServerError`) con mensajes en español. Detecta `navigator.onLine === false`.
2. `src/submit/submit.test.ts` con el cliente mockeado (éxito, error de validación, reintento de red).
3. `scripts/export-csv.mjs`: con el perfil `davidarcer343` y región us-east-2, busca la tabla `SurveyResponse-*` (`aws dynamodb list-tables`), hace scan paginado (solo lectura) y escribe `exports/respuestas-YYYYMMDD.csv` aplanando los dolores (dolor1_code, dolor1_q1, …, dolor3_t4). Excluye `isTest=true` salvo flag `--incluir-pruebas`. Añade `exports/` a `.gitignore`.
4. `README.md` completo: objetivo, arquitectura (Amplify Hosting + AppSync + DynamoDB, auth guest solo create), cómo correr local, sandbox, deploy, exportar, estructura de carpetas, costes (free tier), y cómo se construyó (swarm).
5. Seguridad (puedes tocar `amplify/backend.ts`): desactiva el auto-registro en Cognito (`backend.auth.resources.cfnResources.cfnUserPool.adminCreateUserConfig = { allowAdminCreateUserOnly: true }`) y redespliega el sandbox (`AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once`). En `submitSurvey` acepta un campo honeypot (`meta.hp`): si viene relleno, resuelve sin enviar.
6. `npm test` verde. Reporte en `docs/swarm/W5-REPORTE.md`. Commits pequeños + push a tu rama según el contrato.
