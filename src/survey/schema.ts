import { ACQUISITION_PAINS } from './pains-acquisition';
import { OPERATION_PAINS } from './pains-operation';
import type { Pain, PainCode } from './types';

export * from './questions';
export * from './ficha';

export const RANKING = {
  id: 'ranking',
  text: '¿Cuáles son los principales problemas que están frenando tu negocio hoy?',
  help: 'Selecciona hasta tres dolores y ordénalos: 1 = el que más te frena; 2 = el segundo; 3 = el tercero. Si solo tienes uno o dos, no es obligatorio completar los tres. «Ninguno actualmente» excluye las demás opciones.',
  maxSelections: 3,
};

export const PAINS: Pain[] = [...ACQUISITION_PAINS, ...OPERATION_PAINS];

export const PAIN_BY_CODE = Object.fromEntries(PAINS.map((p) => [p.code, p])) as Record<PainCode, Pain>;
