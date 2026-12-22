# W5 · Reporte (rama `feat/w5-envio`)

## Hecho

- `src/submit/submit.ts`: `submitSurvey(answers, { startedAt, hp?, isTest? })` usa `toSubmission` + `submissionSchema`, metadatos (`durationSec`, `userAgent`, `locale`), honeypot (`hp` relleno → id ficticio sin API), detección `navigator.onLine`, reintentos con backoff (3) en fallos de red.
- `src/submit/errors.ts`: `ValidationError`, `NetworkError`, `ServerError` con mensajes en español.
- `src/submit/submit.test.ts`: éxito, validación, reintento de red, offline, honeypot (cliente Amplify mockeado).
- `scripts/export-csv.mjs`: scan paginado solo lectura de `SurveyResponse-*` → `exports/respuestas-YYYYMMDD.csv`, dolores aplanados `dolor1_*` … `dolor3_*`, excluye `isTest` salvo `--incluir-pruebas`.
- `README.md`: objetivo, arquitectura, local, sandbox, deploy, export, estructura, costes, swarm.
- `amplify/backend.ts`: `allowAdminCreateUserOnly` en el User Pool; sandbox redesplegado.
- `.gitignore`: carpeta `exports/`.

## Cómo probar

```bash
npm test
npm run build
AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once   # ya ejecutado en W5
npm run dev   # requiere amplify_outputs.json

node scripts/export-csv.mjs
```

Integración UI (W4): importar `submitSurvey` desde `src/submit/submit` al enviar el último paso; pasar `startedAt` al montar la encuesta y el valor del campo honeypot oculto en `hp`.

## Verificado

- `npm test`: 33 tests OK (survey + submit).
- `npm run build`: OK.
- Sandbox `us-east-2`: UPDATE_COMPLETE en Cognito User Pool y data.

## Pendientes

- W4 debe cablear `submitSurvey` y el honeypot en el formulario.
- Probar `create` real desde el navegador contra sandbox (deja fila en DynamoDB).
- PR y merge a `main` (Opus).
- Export CSV sin respuestas aún solo valida que encuentra la tabla (no se forzó scan con datos).

## Archivos tocados (alcance W5)

`src/submit/**`, `scripts/export-csv.mjs`, `README.md`, `amplify/backend.ts`, `.gitignore`, `docs/swarm/W5-REPORTE.md`.