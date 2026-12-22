import type { Answers } from '../survey/types';

export interface SubmitMeta {
  startedAt: number;
  /** Honeypot: una persona nunca lo rellena. */
  hp?: string;
}

interface SubmitModule {
  submitSurvey(answers: Answers, meta: SubmitMeta): Promise<{ id: string }>;
}

// TODO(W5): al integrar `src/submit/submit.ts`, cambiar por un import estático.
// El glob permite compilar mientras ese archivo no existe en esta rama.
const modules = import.meta.glob<SubmitModule>('../submit/submit.ts');

export async function sendSurvey(answers: Answers, meta: SubmitMeta): Promise<void> {
  const load = modules['../submit/submit.ts'];
  if (!load) throw new Error('El envío todavía no está disponible. Tus respuestas siguen guardadas.');
  const { submitSurvey } = await load();
  await submitSurvey(answers, meta);
}
