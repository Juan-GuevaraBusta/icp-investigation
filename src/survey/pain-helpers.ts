import { opt, other, select } from './options';
import type { PainCode, Question, Stage } from './types';

export const ALL: Stage[] = ['b4_validacion', 'b4_primeras_ventas', 'b4_ventas_establecidas', 'b4_expansion'];
export const EARLY: Stage[] = ['b4_validacion', 'b4_primeras_ventas'];
export const FROM_SALES: Stage[] = ['b4_primeras_ventas', 'b4_ventas_establecidas', 'b4_expansion'];
export const SCALING: Stage[] = ['b4_ventas_establecidas', 'b4_expansion'];

/** Lista de profundización: la última opción siempre es «Otro (especificar)». */
export function deep(code: PainCode, n: 1 | 2, text: string, labels: string[]): Question {
  const id = `${code.toLowerCase()}_q${n}`;
  return select('single', id, text, [
    ...labels.map((label, i) => opt(`${id}_${i + 1}`, label)),
    other(`${id}_otro`, 'Otro (especificar)'),
  ]);
}
