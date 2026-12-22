import { B1, B10, CONTEXT_QUESTIONS, C1, PAIN_BY_CODE, T1, T3_DESTINO } from './schema';
import { NONE, T1_NONE, activeRanking, showT3 } from './flow';
import { blank, isOtherSelected } from './other';
import { parsePhone } from './phone';
import type { Answers, PainAnswers, Question, Step, StepErrors } from './types';

const REQUIRED_SELECT = 'Selecciona una opción.';
const REQUIRED_TEXT = 'Escribe una respuesta.';
const SPECIFY = 'Especifica tu respuesta.';

/** Valida un valor de selección única/múltiple y su texto «Otro». */
function checkSelect(
  errors: StepErrors,
  q: Question,
  key: string,
  value: string | string[] | undefined,
  otherText: string | undefined,
): void {
  const ids = value === undefined ? [] : Array.isArray(value) ? value : [value];
  if (ids.length === 0 || ids.some((id) => !q.options?.some((o) => o.id === id))) {
    if (!q.optional || ids.length > 0) errors[key] = REQUIRED_SELECT;
    return;
  }
  if (isOtherSelected(q, value) && blank(otherText)) errors[`${key}Other`] = SPECIFY;
}

export function validateStep(step: Step, answers: Answers): StepErrors {
  const errors: StepErrors = {};
  switch (step.kind) {
    case 'context':
      for (const id of step.questionIds) {
        const q = CONTEXT_QUESTIONS.find((x) => x.id === id);
        if (!q) continue;
        if (id === 'b1') {
          if (blank(answers.b1)) errors.b1 = REQUIRED_TEXT;
          else if (answers.b1!.trim().length > B1.maxLength!) {
            errors.b1 = `Máximo ${B1.maxLength} caracteres.`;
          }
          continue;
        }
        const values = answers as unknown as Record<string, string | string[] | undefined>;
        checkSelect(errors, q, id, values[id], values[`${id}Other`] as string | undefined);
        if (id === 'b10' && (answers.b10?.length ?? 0) > B10.maxSelections!) {
          errors.b10 = 'Selecciona máximo dos funciones.';
        }
      }
      break;

    case 'ranking': {
      const ranking = answers.ranking ?? [];
      if (activeRanking(answers).length === 0) errors.ranking = 'Selecciona al menos un dolor.';
      else if (ranking.length > 3) errors.ranking = 'Selecciona máximo tres dolores.';
      else if (ranking.includes(NONE) && ranking.length > 1) {
        errors.ranking = '«Ninguno actualmente» excluye las demás opciones.';
      }
      break;
    }

    case 'deep': {
      const pain = PAIN_BY_CODE[step.code];
      const a: PainAnswers = answers.pains?.[step.code] ?? {};
      for (const key of ['q1', 'q2'] as const) {
        const q = pain[key];
        if (!q) continue;
        if (q.type === 'text') {
          if (blank(a[key])) errors[key] = REQUIRED_TEXT;
        } else {
          checkSelect(errors, q, key, a[key], a[`${key}Other`]);
        }
      }
      break;
    }

    case 'ficha': {
      const a: PainAnswers = answers.pains?.[step.code] ?? {};
      const t1 = a.t1 ?? [];
      checkSelect(errors, T1, 't1', t1, a.t1Other);
      if (t1.includes(T1_NONE) && t1.length > 1) {
        errors.t1 = '«No he realizado ninguna acción» excluye las demás opciones.';
      }
      if (!a.t2) errors.t2 = REQUIRED_SELECT;
      if (showT3(a.t2)) {
        if (!a.t3Range) errors.t3Range = REQUIRED_SELECT;
        if (!a.t3Destino) errors.t3Destino = REQUIRED_SELECT;
        else if (isOtherSelected(T3_DESTINO, a.t3Destino) && blank(a.t3DestinoOther)) {
          errors.t3DestinoOther = SPECIFY;
        }
      }
      if (a.t4 === undefined || !Number.isInteger(a.t4) || a.t4 < 1 || a.t4 > 10) {
        errors.t4 = 'Elige un valor de 1 a 10.';
      }
      break;
    }

    case 'contact':
      if (!blank(answers.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email!.trim())) {
        errors.email = 'Escribe un correo válido.';
      }
      if (!blank(answers.phone)) {
        const localDigits = parsePhone(answers.phone).local.replace(/\D/g, '');
        if (localDigits.length < 6 || localDigits.length > 14) {
          errors.phone = 'Escribe un número válido.';
        }
      }
      break;

    case 'closing':
      if (answers.c1 && isOtherSelected(C1, answers.c1) && blank(answers.c1Other)) {
        errors.c1Other = SPECIFY;
      }
      break;
  }
  return errors;
}
