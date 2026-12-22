# W1 · Scaffold + backend Amplify Gen 2 (Claude Sonnet)

Lee primero `docs/swarm/00-contrato.md` y `docs/encuesta.txt`.

1. En la raíz del repo (ya existe, con git y `docs/`), crea un proyecto Vite React TS sin borrar lo existente: `package.json`, `tsconfig*.json`, `vite.config.ts`, `index.html` mínimo, `src/main.tsx`, `src/App.tsx` placeholder (W4 lo reemplaza). Dependencias: react, react-dom, aws-amplify, zod, motion (framer-motion); dev: vite, @vitejs/plugin-react, typescript, vitest, @testing-library/react, jsdom, @aws-amplify/backend, @aws-amplify/backend-cli, aws-cdk-lib, constructs, tsx. Scripts: dev, build (`tsc -b && vite build`), test (`vitest run`).
2. `amplify/backend.ts`, `amplify/auth/resource.ts` (defineAuth email login mínimo; necesario para identity pool guest), `amplify/data/resource.ts`:
   - Modelo `SurveyResponse` con: contactName, businessName, cityCountry, email, phone (string opcionales); b1 string; b2, b2Other, b3, b3Other, b4 (requerido), b5, b6, b7, b8, b9, b9Other (string); b10 string[] ; b10Other; pains (a.json, requerido: array ordenado de dolores con code, rank, q1, q1Other, q2, q2Other, t1[], t1Other, t2, t3Range, t3Destino, t3DestinoOther, t4); noPains boolean; c1, c1Other; durationSec integer; isTest boolean; userAgent string; locale string.
   - Autorización: `allow.guest().to(['create'])`. `defaultAuthorizationMode: 'identityPool'`.
3. `src/amplify.ts`: `Amplify.configure(outputs)` desde `amplify_outputs.json` (raíz). Importarlo en `main.tsx`.
4. `amplify.yml` para Amplify Hosting Gen 2 (backend `npx ampx pipeline-deploy --branch $AWS_BRANCH --app-id $AWS_APP_ID`, frontend `npm run build`, artifacts `dist`, cache node_modules).
5. Despliega sandbox: `AWS_PROFILE=davidarcer343 AWS_REGION=us-east-2 npx ampx sandbox --once`. Debe generar `amplify_outputs.json`. Si falla bootstrap CDK, haz `npx cdk bootstrap aws://787361122865/us-east-2 --profile davidarcer343`.
6. Verifica `npm run build` OK.
7. Reporte en `docs/swarm/W1-REPORTE.md` y di "LISTO W1".
