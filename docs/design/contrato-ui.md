# Contrato de diseño de la UI (W4)

## Usuario, tarea, acción
Emprendedor, casi siempre en el móvil, que dispone de unos cinco minutos. Tarea única: contar qué frena su negocio.
Acción principal de cada pantalla: responder y pulsar **Siguiente**.

## Dirección
Un cuestionario de diagnóstico, no una landing. Canvas `#0a0a0a`, una columna de lectura (máx. 640 px),
lima `--color-accent` reservado a progreso, selección y CTA. Titulares en Inter Tight con tracking cerrado.

- La selección son **filas de lista** (radio/checkbox nativos), no tarjetas en rejilla. Las opciones cortas van como fichas.
- Las opciones «Nombre: descripción» (B2, B4) se muestran en dos niveles sin cambiar el texto.
- El ranking es el elemento propio del producto: número 1·2·3 en la fila, resumen del orden y explicación de etapa.
- Sin emojis, sin gradientes, sin ilustraciones.

## Orden de lectura
Ruta de secciones y «Paso X de N» → título del paso → preguntas → Atrás / Siguiente (barra fija abajo).

## Estados
| Estado | Comportamiento |
|---|---|
| Entrada | Qué es, duración, contacto opcional. Con borrador: reanudar o empezar de nuevo |
| Error de campo | Texto bajo el campo, foco al primero con error; se limpia al corregir |
| Ranking lleno | El resto se atenúa y se indica cómo cambiar |
| Enviando | Botón desactivado con «Enviando…» |
| Error de envío | Mensaje, respuestas intactas, **Reintentar** |
| Sin conexión | Aviso y reintento al volver la red |
| Éxito | Gracias; se borra el borrador local |

## Responsive
360 px: una columna, escala T4 en 2 filas de 5, objetivos táctiles ≥ 44 px.
≥ 640 px: columna centrada, industrias (B3) en dos columnas, T4 en una fila.

## Movimiento
Ruta ≤ 300 ms; entrada de paso 10 px + fade (dirección según avanzar o volver); pulso al asignar número.
Todo se desactiva con `prefers-reduced-motion`.

## Teclado y foco
Enter avanza; al cambiar de paso el foco va al título; anillo de foco lima visible.

## Puerta de salida
Sin desbordes a 360 px · foco visible · cada control hace algo · textos literales de `docs/encuesta.txt` ·
flujos Validación (1 dolor), Expansión (3 dolores) y D12 recorridos · `build` y `test` verdes.

## Referencias
El MCP de UIZZE no está disponible en esta sesión: no se consultaron pantallas externas.
El diseño se basa en el brief, la marca 30X y los patrones habituales de formularios por pasos.
