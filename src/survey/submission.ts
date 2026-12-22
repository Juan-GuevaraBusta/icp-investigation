import { B10, CONTEXT_QUESTIONS, C1, PAIN_BY_CODE, T1, T3_DESTINO } from './schema';
import { NONE, activeRanking, showB5, showT3 } from './flow';
import { isOtherSelected } from './other';
import { painSubmissionSchema, submissionSchema, type SurveySubmission } from './submission-schema';
import type { Answers, PainAnswers, Question, SubmissionMeta } from './types';

const clean = (v: string | undefined) => v?.trim() || undefined;

/** Texto «Otro» solo si su opción sigue seleccionada. */
const otherFor = (q: Question, value: string | string[] | undefined, text: string | undefined) =>
  isOtherSelected(q, value) ? clean(text) : undefined;

/** Construye el registro final. Lanza ZodError si faltan respuestas. */
export function toSubmission(answers: Answers, meta: SubmissionMeta = {}): SurveySubmission {
  const ranking = activeRanking(answers);
  if (ranking.length === 0) throw new Error('El ranking está vacío.');

  const pains = ranking
    .filter((c) => c !== NONE)
    .map((code, i) => {
      const a: PainAnswers = answers.pains?.[code] ?? {};
      const { q1, q2 } = PAIN_BY_CODE[code];
      const spent = showT3(a.t2);
      return painSubmissionSchema.parse({
        code,
        rank: i + 1,
        q1: clean(a.q1),
        q1Other: otherFor(q1!, a.q1, a.q1Other),
        q2: clean(a.q2),
        q2Other: otherFor(q2!, a.q2, a.q2Other),
        t1: a.t1,
        t1Other: otherFor(T1, a.t1, a.t1Other),
        t2: a.t2,
        t3Range: spent ? a.t3Range : undefined,
        t3Destino: spent ? a.t3Destino : undefined,
        t3DestinoOther: spent ? otherFor(T3_DESTINO, a.t3Destino, a.t3DestinoOther) : undefined,
        t4: a.t4,
      });
    });

  const q = (id: string) => CONTEXT_QUESTIONS.find((x) => x.id === id)!;

  return submissionSchema.parse({
    contactName: clean(answers.contactName),
    businessName: clean(answers.businessName),
    cityCountry: clean(answers.cityCountry),
    email: clean(answers.email),
    phone: clean(answers.phone),
    b1: clean(answers.b1),
    b2: answers.b2,
    b2Other: otherFor(q('b2'), answers.b2, answers.b2Other),
    b3: answers.b3,
    b3Other: otherFor(q('b3'), answers.b3, answers.b3Other),
    b4: answers.b4,
    b5: showB5(answers.b4) ? answers.b5 : undefined,
    b6: answers.b6,
    b7: answers.b7,
    b8: answers.b8,
    b9: answers.b9,
    b9Other: otherFor(q('b9'), answers.b9, answers.b9Other),
    b10: answers.b10,
    b10Other: otherFor(B10, answers.b10, answers.b10Other),
    pains: JSON.stringify(pains),
    noPains: ranking.includes(NONE),
    c1: answers.c1,
    c1Other: otherFor(C1, answers.c1, answers.c1Other),
    durationSec: Math.max(0, Math.round(meta.durationSec ?? 0)),
    isTest: meta.isTest ?? false,
    userAgent: meta.userAgent,
    locale: meta.locale,
  });
}
