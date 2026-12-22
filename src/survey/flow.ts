import { B10, PAINS, PAIN_BY_CODE } from './schema';
import type { Answers, Pain, PainCode, Stage, Step } from './types';

export const NONE: PainCode = 'D12';
export const T1_NONE = 't1_ninguna';

export function visiblePains(stage: Stage | undefined): Pain[] {
  return stage ? PAINS.filter((p) => p.stages.includes(stage)) : [];
}

export function showB5(stage: Stage | undefined): boolean {
  return stage !== undefined && stage !== 'b4_validacion';
}

/** Máximo 3, el orden de selección es la prioridad; D12 es excluyente. */
export function toggleRank(ranking: PainCode[], code: PainCode): PainCode[] {
  if (ranking.includes(code)) return ranking.filter((c) => c !== code);
  if (code === NONE) return [NONE];
  const rest = ranking.filter((c) => c !== NONE);
  return rest.length >= 3 ? rest : [...rest, code];
}

export function toggleT1(selected: string[], id: string): string[] {
  if (selected.includes(id)) return selected.filter((s) => s !== id);
  if (id === T1_NONE) return [T1_NONE];
  return [...selected.filter((s) => s !== T1_NONE), id];
}

export function toggleB10(selected: string[], id: string): string[] {
  if (selected.includes(id)) return selected.filter((s) => s !== id);
  return selected.length >= (B10.maxSelections ?? 2) ? selected : [...selected, id];
}

export function showT3(t2: string | undefined): boolean {
  return t2 === 't2_si';
}

/** Ranking válido para la etapa actual (si el usuario cambia B4, descarta los ocultos). */
export function activeRanking(answers: Answers): PainCode[] {
  const ranking = answers.ranking ?? [];
  const stage = answers.b4;
  return stage ? ranking.filter((c) => PAIN_BY_CODE[c].stages.includes(stage)) : ranking;
}

export function buildSteps(answers: Answers): { steps: Step[]; total: number } {
  const steps: Step[] = [
    { id: 'contact', kind: 'contact' },
    { id: 'context-1', kind: 'context', questionIds: ['b1', 'b2', 'b3'] },
    {
      id: 'context-2',
      kind: 'context',
      // B5 aparece en cuanto se elige una etapa con ventas.
      questionIds: showB5(answers.b4) ? ['b4', 'b5', 'b6', 'b7'] : ['b4', 'b6', 'b7'],
    },
    { id: 'context-3', kind: 'context', questionIds: ['b8', 'b9', 'b10'] },
    { id: 'ranking', kind: 'ranking' },
  ];
  activeRanking(answers)
    .filter((c) => c !== NONE)
    .forEach((code, i) => {
      steps.push({ id: `deep-${code}`, kind: 'deep', code, rank: i + 1 });
      steps.push({ id: `ficha-${code}`, kind: 'ficha', code, rank: i + 1 });
    });
  steps.push({ id: 'closing', kind: 'closing' });
  return { steps, total: steps.length };
}
