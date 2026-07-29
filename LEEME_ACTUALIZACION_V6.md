# Radar de Mercado Turístico · Versión 6

Esta versión mantiene las 14 subwebs y reemplaza el bloque **Mirada sobre el turismo** por un bloque orientado a:

- soluciones que podrían tener sentido para el problema principal;
- viabilidad de destinar presupuesto;
- rango de inversión inicial;
- plazo estimado para comenzar;
- condición que debería cumplir una solución para resultar útil.

Las opciones de solución son diferentes para cada segmento. La encuesta continúa siendo breve y no menciona objetivos comerciales del relevamiento.

## Actualizar una instalación existente

Ejecutar en Supabase SQL Editor:

`ACTUALIZAR_SOLUCIONES_Y_VIABILIDAD.sql`

Este parche conserva los demás cambios realizados desde el panel y no elimina respuestas históricas.

Luego actualizar la web con `Ctrl + F5`.

## Instalación o restablecimiento completo de cuestionarios

Ejecutar:

`ACTUALIZAR_VERSION_SOLUCIONES_V6.sql`

Este archivo reemplaza la configuración completa de las 14 subwebs por la versión 6. No elimina respuestas, pero sí restablece las preguntas y textos de los formularios.

## GitHub Pages

Para que las nuevas subwebs creadas desde el administrador utilicen esta estructura como plantilla, reemplazar los archivos del repositorio por los incluidos en este paquete.
