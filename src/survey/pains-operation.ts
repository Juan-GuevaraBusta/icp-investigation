// Textos y opciones LITERALES de docs/encuesta.txt. No editar sin cambiar el documento.
import { ALL, FROM_SALES, SCALING, deep } from './pain-helpers';
import type { Pain } from './types';

export const OPERATION_PAINS: Pain[] = [
  {
    code: 'D06',
    label: 'Prueban mi producto o servicio, pero no pagan',
    stages: ALL,
    stageNote: 'solo si ofreces pruebas, demos o muestras',
    q1: deep('D06', 1, '¿Cuál es la principal razón por la que quienes lo prueban no pagan?', [
      'La prueba no demuestra suficiente valor',
      'La alternativa gratuita cubre su necesidad',
      'El precio supera su capacidad de pago',
      'La oferta no resuelve su necesidad',
      'Quien prueba no tiene autoridad para comprar',
    ]),
    q2: deep('D06', 2, '¿Qué formato de prueba utilizan principalmente?', [
      'Muestra o demostración',
      'Prueba gratuita por tiempo limitado',
      'Versión gratuita con funciones limitadas',
      'Piloto o servicio inicial sin costo',
      'Prueba informal o manual',
    ]),
  },
  {
    code: 'D07',
    label: 'Mis clientes compran, pero no vuelven ni permanecen',
    stages: FROM_SALES,
    stageNote: 'solo si ya existen ocasiones de recompra o renovación',
    q1: deep('D07', 1, '¿Cuál es la principal razón por la que los clientes dejan de comprar?', [
      'No obtienen el resultado esperado',
      'Encuentran una alternativa más atractiva',
      'El precio deja de justificar el beneficio',
      'Experimentan fallas de servicio o atención',
      'La necesidad del cliente es puntual',
    ]),
    q2: deep('D07', 2, '¿Cuándo ocurre principalmente la pérdida de clientes?', [
      'Después de la primera compra',
      'Durante el uso o prestación del servicio',
      'En el momento de renovar o recomprar',
      'Después de una incidencia o reclamación',
      'No tenemos registro de recompra o cancelación',
    ]),
  },
  {
    code: 'D08',
    label: 'Todo pasa por mí: soy el cuello de botella',
    stages: ALL,
    q1: deep('D08', 1, '¿Por qué el negocio depende tanto de ti?', [
      'La etapa actual no requiere incorporar a otras personas',
      'El conocimiento crítico está exclusivamente en mí',
      'Prefiero conservar el control de las decisiones',
      'No tengo recursos para incorporar apoyo',
      'No encuentro personas con las capacidades requeridas',
      'Las responsabilidades y procesos no están definidos',
    ]),
    q2: deep('D08', 2, '¿Qué actividad depende más de tu intervención directa?', [
      'Decisiones estratégicas y aprobaciones',
      'Ventas y relaciones con clientes',
      'Diseño o desarrollo de la oferta',
      'Producción o prestación del servicio',
      'Administración y finanzas',
      'Coordinación de personas y operaciones',
    ]),
  },
  {
    code: 'D09',
    label: 'Mis procesos internos generan pérdidas de tiempo o recursos',
    stages: FROM_SALES,
    stageNote: 'problemas de eficiencia con la demanda actual',
    q1: deep('D09', 1, '¿Cuál es la causa principal de las ineficiencias actuales?', [
      'Tareas manuales y repetitivas',
      'Errores y retrabajo por falta de estándares',
      'Información dispersa o duplicada',
      'Coordinación deficiente entre personas o áreas',
      'Herramientas o equipos insuficientes',
    ]),
    q2: deep('D09', 2, '¿En qué área se concentran las pérdidas?', [
      'Administración y finanzas',
      'Ventas y atención al cliente',
      'Producción o prestación del servicio',
      'Inventario y logística',
      'Gestión y coordinación del equipo',
    ]),
  },
  {
    code: 'D10',
    label: 'Mi negocio no tiene capacidad para atender más clientes',
    stages: SCALING,
    stageNote: 'capacidad adicional ante una demanda mayor',
    q1: deep('D10', 1, '¿Qué recurso limita principalmente tu capacidad de atender más demanda?', [
      'Capacidad de producción o prestación del servicio',
      'Disponibilidad de personal capacitado',
      'Infraestructura física o tecnológica',
      'Inventario, proveedores o logística',
      'Capital de trabajo para atender pedidos adicionales',
    ]),
    q2: deep('D10', 2, '¿Qué consecuencia ya has observado ante aumentos de demanda?', [
      'He rechazado pedidos o clientes',
      'Se han extendido los plazos de entrega',
      'Ha disminuido la calidad del servicio',
      'Han aumentado los costos o el esfuerzo por pedido',
      'Todavía no se materializa; anticipo el límite',
    ]),
  },
  {
    code: 'D11',
    label: 'Otro (especificar)',
    stages: ALL,
    q1: { id: 'd11_q1', type: 'text', text: '¿Qué situación específica está frenando tu negocio?', help: 'Respuesta abierta breve.' },
    q2: { id: 'd11_q2', type: 'text', text: '¿Cuál consideras que es la principal causa?', help: 'Respuesta abierta breve.' },
  },
  {
    code: 'D12',
    label: 'Ninguno actualmente',
    stages: ALL,
  },
];
