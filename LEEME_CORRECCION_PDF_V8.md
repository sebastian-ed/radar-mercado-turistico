# Corrección de exportación PDF - V8

Esta versión corrige la descarga de respuestas en PDF.

## Problema anterior

El PDF solo exportaba las primeras cuatro preguntas configuradas para la tabla del administrador. Por eso el archivo parecía cortado aunque la respuesta completa estuviera guardada en Supabase.

## Nuevo comportamiento

- Exporta todas las respuestas filtradas.
- Incluye todas las secciones y todas las preguntas de cada subweb.
- Conserva las respuestas abiertas, múltiples y la opción "Otro".
- Incluye datos de contacto y consentimiento.
- Divide automáticamente el contenido en las páginas necesarias.
- Inicia cada respuesta en una página independiente.
- Agrega encabezados de continuidad y numeración de páginas.

## Actualización

No requiere cambios en Supabase ni ejecutar SQL.

Puede reemplazarse únicamente `admin.js` en el repositorio actual. También se incluye el proyecto completo como respaldo.
