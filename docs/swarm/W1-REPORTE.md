# W1 · Reporte (scaffold + backend Amplify Gen 2)

Rama: `feat/w1-scaffold`.

## Hecho
- Vite 8 + React 19 + TypeScript 5.9 strict; scripts `dev`, `build`, `test`, `preview`.
- Backend `amplify/`: auth por email + modelo `SurveyResponse` (solo `guest create`, `identityPool`).
- `src/amplify.ts`, `src/main.tsx`, `amplify.yml` (con Node 22).
- CDK bootstrap en `us-east-2` y sandbox desplegado; `amplify_outputs.json` generado (ignorado por git).

## Verificado
- `npm run build` y `tsc -p amplify/tsconfig.json`: OK.
- `npm ci` real con npm 10 en copia limpia + build: OK.
- `list` como invitado: `Unauthorized`.
- `npm test`: sin tests en esta rama (pasa vacío).

## No verificado
- `create` como invitado: no se probó para no dejar registros en DynamoDB.
- Build en Amplify Hosting: la app de Hosting no está conectada.

## Cómo probar
    npm install
    AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once
    npm run build

## Pendientes y avisos
- Lock: si se cambian dependencias, comprobar `npx npm@10 ci --dry-run`; si falla,
  `npx npm@10 install --package-lock-only` sobre el lock existente. Un lock desde cero sale roto.
- `src/App.tsx` e `index.html` son provisionales (dueño: W4). Al mergear, gana la versión de W4.
- El registro por email queda abierto (valor por defecto). La encuesta no lo necesita:
  conviene desactivarlo antes de publicar.
- `create` anónimo sin límite de peticiones ni captcha: cualquiera puede enviar respuestas basura.
- `npm audit`: 0 vulnerabilidades en dependencias de producción; las de desarrollo
  (tooling de Amplify) reportaron avisos al instalar.
