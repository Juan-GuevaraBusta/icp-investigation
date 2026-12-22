import { z } from 'zod';

const optionalText = z.string().optional();

export const painSubmissionSchema = z.object({
  code: z.enum(['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11']),
  rank: z.number().int().min(1).max(3),
  q1: z.string().min(1),
  q1Other: optionalText,
  q2: z.string().min(1),
  q2Other: optionalText,
  t1: z.array(z.string()).min(1),
  t1Other: optionalText,
  t2: z.string().min(1),
  t3Range: optionalText,
  t3Destino: optionalText,
  t3DestinoOther: optionalText,
  t4: z.number().int().min(1).max(10),
});

/** `pains` viaja como string: AppSync AWSJSON (a.json()) no acepta objetos. */
const painsJson = z.string().refine((s) => {
  try {
    return z.array(painSubmissionSchema).max(3).safeParse(JSON.parse(s)).success;
  } catch {
    return false;
  }
}, 'pains inválido');

export const submissionSchema = z.object({
  contactName: optionalText,
  businessName: optionalText,
  cityCountry: optionalText,
  email: optionalText,
  phone: optionalText,
  b1: z.string().min(1).max(160),
  b2: z.string().min(1),
  b2Other: optionalText,
  b3: z.string().min(1),
  b3Other: optionalText,
  b4: z.enum(['b4_validacion', 'b4_primeras_ventas', 'b4_ventas_establecidas', 'b4_expansion']),
  b5: optionalText,
  b6: z.string().min(1),
  b7: z.string().min(1),
  b8: z.string().min(1),
  b9: z.string().min(1),
  b9Other: optionalText,
  b10: z.array(z.string()).min(1).max(2),
  b10Other: optionalText,
  pains: painsJson,
  noPains: z.boolean(),
  c1: optionalText,
  c1Other: optionalText,
  durationSec: z.number().int().min(0),
  isTest: z.boolean(),
  userAgent: optionalText,
  locale: optionalText,
});

export type PainSubmission = z.infer<typeof painSubmissionSchema>;
export type SurveySubmission = z.infer<typeof submissionSchema>;
