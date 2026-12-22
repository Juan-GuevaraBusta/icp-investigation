import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  SurveyResponse: a
    .model({
      // B0 (opcionales)
      contactName: a.string(),
      businessName: a.string(),
      cityCountry: a.string(),
      email: a.string(),
      phone: a.string(),
      // Contexto
      b1: a.string(),
      b2: a.string(),
      b2Other: a.string(),
      b3: a.string(),
      b3Other: a.string(),
      b4: a.string().required(),
      b5: a.string(),
      b6: a.string(),
      b7: a.string(),
      b8: a.string(),
      b9: a.string(),
      b9Other: a.string(),
      b10: a.string().array(),
      b10Other: a.string(),
      // Array ordenado: { code, rank, q1, q1Other, q2, q2Other, t1[], t1Other,
      // t2, t3Range, t3Destino, t3DestinoOther, t4 }
      pains: a.json().required(),
      noPains: a.boolean(),
      // Cierre
      c1: a.string(),
      c1Other: a.string(),
      // Metadatos
      durationSec: a.integer(),
      isTest: a.boolean(),
      userAgent: a.string(),
      locale: a.string(),
    })
    .authorization((allow) => [allow.guest().to(['create'])]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'identityPool',
  },
});
