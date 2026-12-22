import type { Answers } from '../survey/types';

export interface Draft {
  answers: Answers;
  stepId: string;
  startedAt: number;
}

const KEY = 'icp-encuesta-borrador-v1';

// localStorage puede no estar disponible (modo privado, cuota): el formulario sigue sin autosave.
export function loadDraft(): Draft | null {
  try {
    const draft = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Draft | null;
    return draft && typeof draft.answers === 'object' && typeof draft.stepId === 'string' ? draft : null;
  } catch {
    return null;
  }
}

export function saveDraft(draft: Draft): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    /* sin autosave */
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* sin autosave */
  }
}
