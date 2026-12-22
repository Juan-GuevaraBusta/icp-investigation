// Textos y opciones LITERALES de docs/encuesta.txt. No editar sin cambiar el documento.
import { opt, other, select } from './options';
import type { Question } from './types';

export const T1 = select(
  'multi',
  't1',
  'En los últimos seis meses (o desde que inició tu negocio, si es más reciente), ¿qué has hecho para intentar resolver este problema?',
  [
    { id: 't1_ninguna', label: 'No he realizado ninguna acción', exclusive: true },
    opt('t1_equipo', 'He intentado resolverlo personalmente o con mi equipo'),
    opt('t1_gratuita', 'He buscado información, asesoría o mentoría gratuita'),
    opt('t1_herramientas', 'He probado herramientas o soluciones'),
    opt('t1_pagado', 'He contratado o pagado apoyo externo'),
    other('t1_otra', 'Otra acción (especificar)'),
  ],
  { help: 'Selección múltiple. La primera opción es excluyente.' },
);

export const T2 = select(
  'single',
  't2',
  'Durante ese mismo periodo, ¿has gastado dinero específicamente para resolver este problema?',
  [opt('t2_si', 'Sí'), opt('t2_no', 'No'), opt('t2_no_responde', 'Prefiero no responder')],
);

export const T3_RANGE = select(
  'single',
  't3Range',
  '¿Cuánto gastaste en total y en qué?',
  [
    opt('t3_menos_100', 'Menos de USD 100'),
    opt('t3_100_500', 'USD 100 a menos de 500'),
    opt('t3_500_2000', 'USD 500 a menos de 2.000'),
    opt('t3_2000_10000', 'USD 2.000 a menos de 10.000'),
    opt('t3_10000_mas', 'USD 10.000 o más'),
    opt('t3_no_responde', 'Prefiero no responder'),
  ],
  { help: 'Equivalente en USD.' },
);

export const T3_DESTINO = select('single', 't3Destino', 'destino principal del gasto', [
  opt('t3d_personal', 'personal propio o contratación'),
  opt('t3d_asesorias', 'asesorías o formación'),
  opt('t3d_herramientas', 'herramientas o software'),
  opt('t3d_publicidad', 'publicidad o prospección'),
  opt('t3d_insumos', 'insumos, equipos o infraestructura'),
  other('t3d_otros', 'otros (especificar)'),
]);

export const T4: Question = {
  id: 't4',
  type: 'scale',
  text: '¿Qué tanto está frenando actualmente este problema a tu negocio?',
  help: 'Escala de 1 a 10: 1 = impacto mínimo; 10 = impide cumplir objetivos críticos.',
  min: 1,
  max: 10,
};

export const C1 = select(
  'single',
  'c1',
  'Si pudieras recibir ayuda externa para resolver tus principales problemas, ¿qué tipo de apoyo tendría mayor valor para ti?',
  [
    opt('c1_capital', 'Acceso a capital o financiación'),
    opt('c1_mentorias', 'Mentorías y conocimientos especializados'),
    opt('c1_talento', 'Acceso a talento o socios estratégicos'),
    opt('c1_tecnologia', 'Herramientas tecnológicas y automatización'),
    opt('c1_conexiones', 'Conexiones comerciales y acceso a clientes'),
    opt('c1_acompanamiento', 'Acompañamiento práctico en la ejecución'),
    other('c1_otro', 'Otro (especificar)'),
    opt('c1_ninguno', 'Ninguno'),
  ],
  { optional: true },
);
