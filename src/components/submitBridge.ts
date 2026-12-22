import { submitSurvey } from '../submit/submit';
import type { Answers } from '../survey/types';

export interface SubmitMeta {
  startedAt: number;
  /** Honeypot: una persona nunca lo rellena. */
  hp?: string;
  /** Envío de prueba (?prueba=1): el export lo excluye. */
  isTest?: boolean;
}

// Import estático a propósito: con un chunk aparte, quien tenga la página
// abierta durante un deploy pide un archivo que ya no existe y el envío falla.
export async function sendSurvey(answers: Answers, meta: SubmitMeta): Promise<void> {
  await submitSurvey(answers, meta);
}
