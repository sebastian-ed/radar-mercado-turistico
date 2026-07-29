# Radar de Mercado Turístico · 14 subwebs

Este paquete incorpora una nueva subweb para **profesionales del turismo: licenciados y guías** y agrega a las catorce subwebs un bloque comparativo común.

## Objetivo metodológico

El relevamiento permite:

- identificar problemas operativos, comerciales, laborales y profesionales de cada perfil;
- conocer cuáles consideran que son los problemas más urgentes del turismo;
- medir cuánto coincide la mirada del sector público con la realidad percibida;
- detectar diferencias entre organismos, empresas, profesionales e instituciones;
- comparar respuestas porque las preguntas centrales utilizan los mismos identificadores y opciones.

## Para actualizar una instalación que ya funciona

1. Ingresar al proyecto correcto de Supabase.
2. Abrir **SQL Editor**.
3. Ejecutar `AGREGAR_PROFESIONALES_Y_ENFOQUE_COMPARATIVO.sql`.
4. Volver al panel administrador y actualizar con `Ctrl + F5`.

No es necesario reemplazar los archivos de GitHub. El constructor obtiene las subwebs desde Supabase.

## Para una instalación nueva

Ejecutar `INSTALAR_TODO_CON_14_SUBWEBS.sql` y luego publicar los archivos web.

## Nueva subweb

**Profesionales del turismo: licenciados y guías**

`index.html?segmento=profesionales-turismo`

La primera pregunta de perfil permite diferenciar:

- Licenciado/a en Turismo.
- Guía de turismo.
- Licenciado/a y guía.
- Técnico/a en Turismo.
- Otro perfil profesional del turismo.

## Bloque comparativo incorporado a todas las subwebs

- Problemas más urgentes del turismo.
- Problema más subestimado.
- Alineación del diagnóstico público con la realidad.
- Calidad de la articulación público-privada-profesional.
- Diferencias entre la mirada de organismos y trabajadores del sector.
- Medida prioritaria para los próximos 12 meses.
- Actores que deberían liderar las soluciones.

Ejecutar nuevamente el SQL restablece la configuración de estas catorce subwebs a la versión incluida, sin eliminar respuestas.
