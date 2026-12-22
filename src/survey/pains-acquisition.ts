// Textos y opciones LITERALES de docs/encuesta.txt. No editar sin cambiar el documento.
import { ALL, EARLY, FROM_SALES, deep } from './pain-helpers';
import type { Pain } from './types';

export const ACQUISITION_PAINS: Pain[] = [
  {
    code: 'D01',
    label: 'No tengo evidencia suficiente de que exista demanda',
    stages: EARLY,
    q1: deep('D01', 1, '¿Por qué aún no tienes evidencia suficiente de demanda?', [
      'Todavía no he investigado a clientes reales',
      'Me cuesta acceder al segmento de clientes adecuado',
      'He recogido opiniones, pero no he probado la disposición a pagar',
      'Las pruebas dan resultados contradictorios',
      'He probado la oferta, pero la demanda observada es insuficiente',
    ]),
    q2: deep('D01', 2, '¿Qué evidencia has obtenido hasta ahora?', [
      'Opiniones informales',
      'Entrevistas o encuestas a potenciales clientes',
      'Pruebas o prototipos con usuarios',
      'Pedidos, reservas o pagos reales',
      'Todavía no he hecho ninguna prueba',
    ]),
  },
  {
    code: 'D02',
    label: 'Mi producto o servicio aún no está listo para vender',
    stages: EARLY,
    q1: deep('D02', 1, '¿Cuál es la principal razón por la que aún no puedes comercializar tu oferta?', [
      'Recursos económicos insuficientes',
      'Capacidades técnicas o productivas insuficientes',
      'Cambios frecuentes en lo que quiero ofrecer',
      'Dependencia de proveedores o insumos',
      'Requisitos legales o certificaciones pendientes',
      'Prioridades o tiempo de desarrollo',
    ]),
    q2: deep('D02', 2, '¿Qué parte concreta de la oferta falta para poder venderla?', [
      'Versión básica o prototipo funcional',
      'Proceso de entrega o prestación del servicio',
      'Pruebas de calidad o seguridad',
      'Permisos o documentación',
      'Condiciones comerciales (precio, alcance o entrega)',
    ]),
  },
  {
    code: 'D03',
    label: 'No consigo clientes fuera de mis contactos',
    stages: ALL,
    stageNote: 'si buscas clientes y aún no tienes un canal externo que funcione',
    q1: deep('D03', 1, '¿Cuál es la principal razón por la que dependes de tu red de contactos?', [
      'No tengo identificado dónde encontrar al cliente objetivo',
      'No tengo un mensaje comercial que atraiga nuevos clientes',
      'Mi oferta requiere confianza previa o referencias',
      'He probado canales externos y no generaron clientes',
      'He priorizado mi red y no he probado otros canales',
    ]),
    q2: deep('D03', 2, '¿Qué canal empleas principalmente para generar nuevas oportunidades?', [
      'Contactos personales y profesionales',
      'Referencias de clientes',
      'Prospección directa a desconocidos',
      'Contenido, publicidad o buscadores',
      'Alianzas, eventos o intermediarios',
      'Todavía no realizo acciones comerciales',
    ]),
  },
  {
    code: 'D04',
    label: 'Mi canal de adquisición ya funciona, pero no crece o es demasiado costoso',
    stages: FROM_SALES,
    stageNote: 'si ya tienes un canal externo que genera clientes',
    q1: deep('D04', 1, '¿Qué explica principalmente el bajo rendimiento de tu canal?', [
      'Audiencia limitada o saturada',
      'Mensaje u oferta poco atractivos',
      'Segmentación demasiado amplia o incorrecta',
      'Costos crecientes del canal',
      'Capacidad insuficiente para gestionar u optimizar el canal',
    ]),
    q2: deep('D04', 2, '¿Qué indicador del canal se ha deteriorado o limita el crecimiento?', [
      'Cantidad de interesados',
      'Costo por interesado',
      'Proporción de interesados que cumplen el perfil objetivo',
      'Costo por cliente adquirido',
      'No contamos con mediciones del canal',
    ]),
  },
  {
    code: 'D05',
    label: 'Me llegan interesados, pero no cierro ventas',
    stages: FROM_SALES,
    stageNote: 'interesados que no han probado la oferta',
    q1: deep('D05', 1, '¿Cuál es la principal razón por la que los interesados no compran?', [
      'No tienen presupuesto suficiente',
      'No perciben el valor de la oferta',
      'No confían en el negocio',
      'Prefieren una alternativa',
      'El proceso comercial pierde continuidad',
    ]),
    q2: deep('D05', 2, '¿En qué momento pierdes más oportunidades?', [
      'Primer contacto',
      'Presentación de la oferta',
      'Cotización o negociación',
      'Seguimiento después de cotizar',
      'Formalización o pago',
      'No registramos las etapas comerciales',
    ]),
  },
];
