import type { Option, Question } from './types';

export const opt = (id: string, label: string): Option => ({ id, label });
export const other = (id: string, label: string): Option => ({ id, label, isOther: true });

export function select(
  type: 'single' | 'multi',
  id: string,
  text: string,
  options: Option[],
  extra: Partial<Question> = {},
): Question {
  return { id, type, text, options, hasOther: options.some((o) => o.isOther), ...extra };
}
