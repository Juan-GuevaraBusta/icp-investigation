import type { Question } from './types';

export const blank = (v: string | undefined) => !v?.trim();

export function isOtherSelected(q: Question, value: string | string[] | undefined): boolean {
  const ids = Array.isArray(value) ? value : [value];
  return !!q.options?.some((o) => o.isOther && ids.includes(o.id));
}
