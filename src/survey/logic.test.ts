import { describe, expect, it } from 'vitest';
import {
  activeRanking, buildSteps, showB5, showT3, toSubmission, toggleB10, toggleRank, toggleT1,
  validateStep, visiblePains,
} from './logic';
import type { Answers, PainCode, Stage, Step } from './types';

const codes = (stage: Stage) => visiblePains(stage).map((p) => p.code);

const complete: Answers = {
  b1: 'Vendo café a oficinas',
  b2: 'b2_tradicional',
  b3: 'b3_comercio',
  b4: 'b4_primeras_ventas',
  b5: 'b5_menos_500',
  b7: 'b7_1',
  b10: ['b10_ventas'],
  ranking: ['D01', 'D11'],
  pains: {
    D01: { q1: 'd01_q1_1', q2: 'd01_q2_otro', q2Other: 'Lista de espera', t1: ['t1_equipo'], t2: 't2_si', t3Range: 't3_menos_100', t3Destino: 't3d_publicidad', t4: 8 },
    D11: { q1: 'Permisos', q2: 'Trámites', t1: ['t1_ninguna'], t2: 't2_no', t3Range: 't3_menos_100', t4: 3 },
  },
};

describe('dolores por etapa', () => {
  it.each<[Stage, PainCode[]]>([
    ['b4_validacion', ['D01', 'D02', 'D03', 'D06', 'D08', 'D11', 'D12']],
    ['b4_primeras_ventas', ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D11', 'D12']],
    ['b4_ventas_establecidas', ['D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D12']],
    ['b4_expansion', ['D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D12']],
  ])('%s', (stage, expected) => {
    expect(codes(stage)).toEqual(expected);
  });

  it('sin etapa no muestra ninguno', () => {
    expect(visiblePains(undefined)).toEqual([]);
  });

  it('descarta del ranking los ocultos al cambiar de etapa', () => {
    expect(activeRanking({ b4: 'b4_expansion', ranking: ['D01', 'D10'] })).toEqual(['D10']);
  });
});

describe('condiciones', () => {
  it('B5 oculto en Validación', () => {
    expect(showB5('b4_validacion')).toBe(false);
    expect(showB5('b4_primeras_ventas')).toBe(true);
    expect(buildSteps({ b4: 'b4_validacion' }).steps[2]).toMatchObject({ questionIds: ['b4', 'b7'] });
    expect(buildSteps({}).steps[3]).toMatchObject({ id: 'context-3', questionIds: ['b10'] });
  });

  it('T3 solo con Sí', () => {
    expect(showT3('t2_si')).toBe(true);
    expect(showT3('t2_no')).toBe(false);
    expect(showT3('t2_no_responde')).toBe(false);
    const step: Step = { id: 'ficha-D01', kind: 'ficha', code: 'D01', rank: 1 };
    const base = { t1: ['t1_equipo'], t4: 5 };
    expect(validateStep(step, { pains: { D01: { ...base, t2: 't2_no' } } })).toEqual({});
    expect(Object.keys(validateStep(step, { pains: { D01: { ...base, t2: 't2_si' } } }))).toEqual(['t3Range', 't3Destino']);
  });

  it('T1 «ninguna acción» es excluyente', () => {
    expect(toggleT1(['t1_equipo', 't1_pagado'], 't1_ninguna')).toEqual(['t1_ninguna']);
    expect(toggleT1(['t1_ninguna'], 't1_equipo')).toEqual(['t1_equipo']);
  });

  it('B10 máximo 2', () => {
    expect(toggleB10(['b10_ventas', 'b10_marketing'], 'b10_finanzas')).toEqual(['b10_ventas', 'b10_marketing']);
  });
});

describe('ranking', () => {
  it('tope 3 y orden de selección', () => {
    let r: PainCode[] = [];
    for (const c of ['D08', 'D03', 'D06', 'D11'] as PainCode[]) r = toggleRank(r, c);
    expect(r).toEqual(['D08', 'D03', 'D06']);
    expect(toggleRank(r, 'D08')).toEqual(['D03', 'D06']);
  });

  it('D12 excluyente en ambos sentidos', () => {
    expect(toggleRank(['D01', 'D03', 'D06'], 'D12')).toEqual(['D12']);
    expect(toggleRank(['D12'], 'D01')).toEqual(['D01']);
  });
});

describe('pasos', () => {
  it.each<[PainCode[], number]>([
    [[], 6],
    [['D03'], 8],
    [['D03', 'D06', 'D08'], 12],
    [['D12'], 6],
  ])('ranking %j → %i pasos', (ranking, total) => {
    const result = buildSteps({ b4: 'b4_expansion', ranking });
    expect(result.total).toBe(total);
    expect(result.steps).toHaveLength(total);
    expect(result.steps.at(-1)?.kind).toBe('closing');
  });
});

describe('validación', () => {
  const ctx1 = buildSteps({}).steps.find((s) => s.kind === 'context')!;

  it('B1 requerido y ≤160', () => {
    expect(validateStep(ctx1!, {}).b1).toBeDefined();
    expect(validateStep(ctx1!, { b1: 'a'.repeat(161) }).b1).toBe('Máximo 160 caracteres.');
  });

  it('«Otro» exige especificar', () => {
    expect(validateStep(ctx1!, { b1: 'x', b2: 'b2_otro', b3: 'b3_salud' })).toEqual({ b2Other: 'Especifica tu respuesta.' });
  });

  it('contacto y cierre opcionales', () => {
    expect(validateStep({ id: 'contact', kind: 'contact' }, {})).toEqual({});
    expect(validateStep({ id: 'closing', kind: 'closing' }, {})).toEqual({});
  });

  it('correo inválido solo en contacto', () => {
    const bad = { email: 'no-es-correo' };
    expect(validateStep({ id: 'contact', kind: 'contact' }, bad).email).toBe('Escribe un correo válido.');
    expect(validateStep({ id: 'closing', kind: 'closing' }, bad)).toEqual({});
  });

  it('teléfono opcional: si hay valor, la parte local lleva entre 6 y 14 dígitos', () => {
    const step = { id: 'contact', kind: 'contact' } as const;
    expect(validateStep(step, { phone: '+57 3001234567' })).toEqual({});
    expect(validateStep(step, { phone: '+57 12345' }).phone).toBe('Escribe un número válido.');
    expect(validateStep(step, { phone: '+57 123456789012345' }).phone).toBe('Escribe un número válido.');
  });

  it('un recorrido completo no tiene errores', () => {
    for (const step of buildSteps(complete).steps) expect(validateStep(step, complete)).toEqual({});
  });
});

describe('toSubmission', () => {
  it('serializa dolores en orden y limpia T3 sin gasto', () => {
    const s = toSubmission(complete, { durationSec: 90.4, isTest: true });
    const pains = JSON.parse(s.pains);
    expect(pains.map((p: { code: string; rank: number }) => [p.code, p.rank])).toEqual([['D01', 1], ['D11', 2]]);
    expect(pains[1].t3Range).toBeUndefined();
    expect(s).toMatchObject({ noPains: false, durationSec: 90, isTest: true });
  });

  it('D12: sin dolores', () => {
    const s = toSubmission({ ...complete, ranking: ['D12'] });
    expect(s.pains).toBe('[]');
    expect(s.noPains).toBe(true);
  });

  it('omite B5 en Validación', () => {
    expect(toSubmission({ ...complete, b4: 'b4_validacion' }).b5).toBeUndefined();
  });

  it('rechaza respuestas incompletas', () => {
    expect(() => toSubmission({ ...complete, b1: '' })).toThrow();
    expect(() => toSubmission({ ...complete, ranking: [] })).toThrow();
  });
});
