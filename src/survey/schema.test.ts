/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import doc from '../../docs/encuesta.txt?raw';
import {
  B0, C1, CONTEXT_QUESTIONS, PAINS, RANKING, T1, T2, T3_DESTINO, T3_RANGE, T4,
} from './schema';
import type { Question } from './types';

const deepQuestions = PAINS.flatMap((p) => [p.q1, p.q2]).filter((q): q is Question => !!q);
const all: Question[] = [...CONTEXT_QUESTIONS, ...deepQuestions, T1, T2, T3_RANGE, T3_DESTINO, T4, C1];

describe('schema', () => {
  it('toda lista de profundización tiene «Otro (especificar)»', () => {
    const lists = deepQuestions.filter((q) => q.options);
    expect(lists).toHaveLength(20);
    for (const q of lists) {
      expect(q.hasOther, q.id).toBe(true);
      expect(q.options!.filter((o) => o.isOther).map((o) => o.label), q.id).toEqual(['Otro (especificar)']);
    }
  });

  it('D11 abierto, D12 sin profundización', () => {
    expect(PAINS.find((p) => p.code === 'D11')).toMatchObject({ q1: { type: 'text' }, q2: { type: 'text' } });
    const d12 = PAINS.find((p) => p.code === 'D12')!;
    expect(d12.q1).toBeUndefined();
    expect(d12.q2).toBeUndefined();
  });

  it('ids únicos', () => {
    const ids = all.flatMap((q) => [q.id, ...(q.options?.map((o) => o.id) ?? [])]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('textos y opciones son literales del documento', () => {
    const texts = [
      RANKING.text,
      ...B0.fields.map((f) => f.label),
      ...PAINS.flatMap((p) => [p.label, p.stageNote]),
      ...all.flatMap((q) => [q.text, q.help, ...(q.options?.map((o) => o.label) ?? [])]),
    ].filter((t): t is string => !!t);
    expect(texts.filter((t) => !doc.includes(t))).toEqual([]);
  });
});
