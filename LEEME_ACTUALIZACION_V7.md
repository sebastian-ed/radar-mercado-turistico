# Radar de Mercado Turístico · V7

Esta versión conserva el relevamiento breve de problemas, las soluciones que tendrían sentido, la viabilidad presupuestaria y el plazo. Además, incorpora nuevamente una sección común llamada **Mirada sobre el turismo** en las 14 subwebs.

## Actualizar una instalación existente

1. Abrir el proyecto correcto en Supabase.
2. Ingresar a **SQL Editor**.
3. Ejecutar completo `ACTUALIZAR_MIRADA_SOBRE_EL_TURISMO_V7.sql`.
4. Volver al panel administrador y actualizar con `Ctrl + F5`.

No es necesario volver a subir archivos a GitHub para aplicar el cambio a las subwebs existentes.

## Instalación o restablecimiento completo de los 14 formularios

Ejecutar `ACTUALIZAR_VERSION_COMPLETA_V7.sql`. Este archivo vuelve a cargar la configuración completa de los 14 cuestionarios en versión 7 sin eliminar las respuestas almacenadas.

## Sección común incorporada

- Problemas más urgentes que enfrenta el turismo.
- Nivel de alineación entre las prioridades públicas y los problemas reales.
- Problema del turismo que actualmente está siendo subestimado.

Los identificadores de estas preguntas son iguales en todas las subwebs. Esto permite comparar las respuestas de agencias, operadores, hoteles, transportistas, organismos, cámaras, profesionales y los demás segmentos.
