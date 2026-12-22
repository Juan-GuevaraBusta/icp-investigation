// Textos y opciones LITERALES de docs/encuesta.txt. No editar sin cambiar el documento.
import { opt, other, select } from './options';
import type { ContactField, Question } from './types';

export const CONTEXT_INTRO =
  'Preguntas de contexto. Selección única, salvo cuando se indique lo contrario.';

export const B0 = {
  id: 'b0',
  text: 'Datos generales (opcionales)',
  help: 'Campos breves de texto. Los datos de contacto son voluntarios y pueden recogerse al cierre para facilitar el seguimiento.',
  fields: [
    { id: 'contactName', label: 'Nombre del emprendedor' },
    { id: 'businessName', label: 'Nombre del negocio' },
    { id: 'cityCountry', label: 'Ciudad y país' },
    { id: 'email', label: 'Correo electrónico' },
    { id: 'phone', label: 'Teléfono o WhatsApp' },
  ] as { id: ContactField; label: string }[],
};

export const B1: Question = {
  id: 'b1',
  type: 'text',
  text: 'En una frase, ¿qué hace tu negocio?',
  help: 'Respuesta breve: qué ofrece y a quién se lo ofrece.',
  maxLength: 160,
};

export const B2 = select('single', 'b2', '¿Qué tipo de negocio estás construyendo?', [
  opt('b2_startup_tec', 'Startup tecnológica: negocio diseñado para crecer de forma rápida y replicable, cuya propuesta central depende de tecnología propia o diferenciadora'),
  opt('b2_startup_no_tec', 'Startup no tecnológica: negocio diseñado para crecer de forma rápida y replicable sin que la tecnología sea el núcleo de su propuesta'),
  opt('b2_tradicional', 'Empresa tradicional: organización orientada a operar y crecer de forma sostenida con un modelo comercial establecido'),
  opt('b2_independiente', 'Negocio independiente: actividad que depende principalmente del trabajo personal de su propietario'),
  other('b2_otro', 'Otro (especificar)'),
]);

export const B3 = select(
  'single',
  'b3',
  '¿En qué industria opera principalmente tu negocio?',
  [
    opt('b3_agro', 'Agropecuaria y alimentos primarios'),
    opt('b3_comercio', 'Comercio y distribución'),
    opt('b3_manufactura', 'Manufactura e industria'),
    opt('b3_gastronomia', 'Gastronomía y alojamiento'),
    opt('b3_servicios', 'Servicios profesionales y empresariales'),
    opt('b3_educacion', 'Educación'),
    opt('b3_salud', 'Salud y bienestar'),
    opt('b3_finanzas', 'Finanzas y seguros'),
    opt('b3_transporte', 'Transporte y logística'),
    opt('b3_construccion', 'Construcción e inmobiliario'),
    opt('b3_medios', 'Medios, entretenimiento y cultura'),
    opt('b3_tic', 'Información y comunicaciones'),
    other('b3_otra', 'Otra (especificar)'),
  ],
  { help: 'Seleccionar según el mercado al que sirve principalmente, no según el uso de tecnología.' },
);

export const B4 = select('single', 'b4', '¿En qué etapa se encuentra tu negocio?', [
  opt('b4_validacion', 'Validación: todavía no tengo ventas comerciales'),
  opt('b4_primeras_ventas', 'Primeras ventas: ya he vendido, pero aún no tengo una demanda estable'),
  opt('b4_ventas_establecidas', 'Ventas establecidas: tengo ventas habituales o previsibles'),
  opt('b4_expansion', 'Expansión: tengo ventas establecidas y estoy ampliando mercados, oferta o capacidad'),
]);

export const B5 = select(
  'single',
  'b5',
  '¿Cuánto factura tu negocio en un mes promedio?',
  [
    opt('b5_menos_500', 'Menos de USD 500'),
    opt('b5_500_2000', 'USD 500 a menos de 2.000'),
    opt('b5_2000_10000', 'USD 2.000 a menos de 10.000'),
    opt('b5_10000_50000', 'USD 10.000 a menos de 50.000'),
    opt('b5_50000_mas', 'USD 50.000 o más'),
    opt('b5_no_responde', 'Prefiero no responder'),
  ],
  { help: 'Promedio de los últimos tres meses (o meses disponibles); equivalente en USD. Solo se muestra desde primeras ventas.' },
);

export const B6 = select(
  'single',
  'b6',
  '¿Cómo describirías la liquidez actual del negocio?',
  [
    opt('b6_sin_gastos', 'Aún no tengo gastos recurrentes'),
    opt('b6_menos_1_mes', 'Puedo cubrir menos de un mes de gastos recurrentes'),
    opt('b6_1_3_meses', 'Puedo cubrir de uno a menos de tres meses'),
    opt('b6_3_meses_mas', 'Puedo cubrir tres meses o más'),
    opt('b6_no_responde', 'Prefiero no responder'),
  ],
  { help: 'Considerar efectivo y recursos líquidos disponibles para cubrir los gastos actuales, sin contar ventas futuras.' },
);

export const B7 = select(
  'single',
  'b7',
  '¿Cuántas personas trabajan de tiempo completo, incluyéndote si corresponde?',
  [
    opt('b7_0', '0'),
    opt('b7_1', '1'),
    opt('b7_2_5', '2–5'),
    opt('b7_6_20', '6–20'),
    opt('b7_21_50', '21–50'),
    opt('b7_mas_50', 'Más de 50'),
  ],
);

export const B8 = select('single', 'b8', '¿Cuántos años de experiencia tienes como emprendedor?', [
  opt('b8_menos_1', 'Menos de 1 año'),
  opt('b8_1_3', '1 a menos de 3 años'),
  opt('b8_3_5', '3 a 5 años'),
  opt('b8_mas_5', 'Más de 5 años'),
]);

export const B9 = select('single', 'b9', '¿Cuál es tu posición principal en este negocio?', [
  opt('b9_fundador_unico', 'Fundador y propietario único'),
  opt('b9_cofundador', 'Cofundador o socio activo'),
  opt('b9_adquirio', 'Propietario que adquirió o heredó el negocio'),
  opt('b9_directivo', 'Directivo o gerente sin participación en la propiedad'),
  opt('b9_colaborador', 'Colaborador con responsabilidades de gestión'),
  other('b9_otro', 'Otro (especificar)'),
]);

export const B10 = select(
  'multi',
  'b10',
  '¿En qué funciones trabajas directamente la mayor parte de tu tiempo?',
  [
    opt('b10_direccion', 'Dirección, estrategia y planificación'),
    opt('b10_ventas', 'Ventas y desarrollo comercial'),
    opt('b10_marketing', 'Marketing y adquisición'),
    opt('b10_producto', 'Diseño, desarrollo de producto o tecnología'),
    opt('b10_operaciones', 'Producción, prestación del servicio y operaciones'),
    opt('b10_finanzas', 'Finanzas y administración'),
    opt('b10_personas', 'Gestión de personas y contratación'),
    opt('b10_atencion', 'Atención al cliente y posventa'),
    other('b10_otra', 'Otra (especificar)'),
  ],
  {
    help: 'Selecciona hasta dos funciones. Si ejerces varias, elige las que ocupan más tiempo.',
    maxSelections: 2,
  },
);

export const CONTEXT_QUESTIONS: Question[] = [B1, B2, B3, B4, B5, B6, B7, B8, B9, B10];
