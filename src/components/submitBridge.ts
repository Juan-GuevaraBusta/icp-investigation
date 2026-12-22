import type { Answers } from '../survey/types';

export interface SubmitMeta {
  startedAt: number;
  /** Honeypot: una persona nunca lo rellena. */
  hp?: string;
  /** Envío de prueba (?prueba=1): el export lo excluye. */
  isTest?: boolean;
}

interface SubmitModule {
  submitSurvey(answers: Answers, meta: SubmitMeta): Promise<{ id: string }>;
}

export async function sendSurvey(answers: Answers, meta: SubmitMeta): Promise<void> {
  // Import dinámico: el SDK de Amplify se carga solo al enviar.
  const { submitSurvey }: SubmitModule = await import('../submit/submit');
  await submitSurvey(answers, meta);
}
