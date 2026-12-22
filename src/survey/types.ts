export type Stage =
  | 'b4_validacion'
  | 'b4_primeras_ventas'
  | 'b4_ventas_establecidas'
  | 'b4_expansion';

export type PainCode =
  | 'D01' | 'D02' | 'D03' | 'D04' | 'D05' | 'D06'
  | 'D07' | 'D08' | 'D09' | 'D10' | 'D11' | 'D12';

export interface Option {
  id: string;
  label: string;
  /** La opción pide texto libre «(especificar)». */
  isOther?: boolean;
  /** La opción excluye a las demás (selección múltiple). */
  exclusive?: boolean;
}

export type QuestionType = 'text' | 'single' | 'multi' | 'scale';

export interface Question {
  /** Identificador de la pregunta: b2, d01_q1, t1, c1… */
  id: string;
  type: QuestionType;
  text: string;
  help?: string;
  options?: Option[];
  hasOther?: boolean;
  optional?: boolean;
  maxSelections?: number;
  maxLength?: number;
  min?: number;
  max?: number;
}

export interface Pain {
  code: PainCode;
  label: string;
  /** Etapas B4 en las que se muestra. */
  stages: Stage[];
  /** Condición entre paréntesis del documento, para mostrar como ayuda. */
  stageNote?: string;
  /** Profundización. Ausente en D12. */
  q1?: Question;
  q2?: Question;
}

export type ContactField = 'contactName' | 'businessName' | 'cityCountry' | 'email' | 'phone';

export interface PainAnswers {
  /** id de opción, o texto libre en D11. */
  q1?: string;
  q1Other?: string;
  q2?: string;
  q2Other?: string;
  t1?: string[];
  t1Other?: string;
  t2?: string;
  t3Range?: string;
  t3Destino?: string;
  t3DestinoOther?: string;
  t4?: number;
}

/** Respuestas en curso. Las de selección guardan el id de la opción. */
export interface Answers {
  contactName?: string;
  businessName?: string;
  cityCountry?: string;
  email?: string;
  phone?: string;
  b1?: string;
  b2?: string;
  b2Other?: string;
  b3?: string;
  b3Other?: string;
  b4?: Stage;
  b5?: string;
  b6?: string;
  b7?: string;
  b8?: string;
  b9?: string;
  b9Other?: string;
  b10?: string[];
  b10Other?: string;
  /** Orden = prioridad (posición 0 = rank 1). ['D12'] = ninguno. */
  ranking?: PainCode[];
  pains?: Partial<Record<PainCode, PainAnswers>>;
  c1?: string;
  c1Other?: string;
}

export type Step =
  | { id: string; kind: 'contact' }
  | { id: string; kind: 'context'; questionIds: string[] }
  | { id: string; kind: 'ranking' }
  | { id: string; kind: 'deep'; code: PainCode; rank: number }
  | { id: string; kind: 'ficha'; code: PainCode; rank: number }
  | { id: string; kind: 'closing' };

/** Claves = campo de Answers o, en pasos por dolor, campo de PainAnswers. */
export type StepErrors = Record<string, string>;

export interface SubmissionMeta {
  durationSec?: number;
  isTest?: boolean;
  userAgent?: string;
  locale?: string;
}
