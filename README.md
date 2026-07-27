# Radar de Mercado Turístico — versión segmentada

Aplicación estática para investigación de mercado en turismo. La primera subweb incluida está orientada a **agentes y agencias de viajes**. La arquitectura permite incorporar nuevos segmentos sin duplicar repositorios ni bases de datos.

## Enlaces

- Encuesta de agencias: `index.html?segmento=agencias-viajes`
- Panel administrador: `admin.html`

Al publicarlo en GitHub Pages, el formato será:

- `https://TU-USUARIO.github.io/TU-REPO/index.html?segmento=agencias-viajes`
- `https://TU-USUARIO.github.io/TU-REPO/admin.html`

## Qué incluye

- Cuestionario específico para agentes y agencias de viajes.
- Preguntas sobre captación, conversión, cotización, seguimiento, márgenes, proveedores, tareas repetitivas, pagos, postventa, marketing, estacionalidad y fidelización.
- Captura de problema crítico, solución actual, costo del problema y resultado esperado.
- Urgencia, impacto, disposición a invertir, rango y plazo.
- Panel privado con filtros, métricas, gráficos, ranking de oportunidades, palabras frecuentes y respuestas individuales.
- Exportación CSV y PDF.
- Eliminación segura mediante frase de confirmación.
- Editor de textos, preguntas y opciones desde el panel.
- Enlace público copiable desde el administrador.
- Base preparada para separar respuestas por `segment_slug`.

## Instalación

1. Abrí el proyecto Supabase usado por la app.
2. Ingresá en **SQL Editor**.
3. Ejecutá completo `supabase_schema.sql`.
4. En **Authentication → Users**, creá un usuario administrador con email y contraseña.
5. Verificá `config.js`. El ZIP conserva la URL y anon key públicas del proyecto adjunto.
6. Subí todos los archivos a la raíz del repositorio de GitHub.
7. En GitHub: **Settings → Pages → Deploy from a branch → main / root**.

Las tablas nuevas son:

- `market_research_responses`
- `market_survey_configs`

No se modifican las tablas de la app anterior.

## Cómo agregar otra subweb

La aplicación usa un registro central en `segment-config.js`.

Para agregar, por ejemplo, guías de turismo:

1. Duplicá la configuración `AGENCIES_CONFIG` y renombrala como `GUIDES_CONFIG`.
2. Cambiá `segment.slug` a `guias-turismo`.
3. Adaptá textos, campos y opciones al segmento.
4. Agregá el segmento en `SEGMENT_REGISTRY`.
5. Agregá la configuración en `DEFAULT_SEGMENT_CONFIGS`.
6. El enlace quedará: `index.html?segmento=guias-turismo`.

La respuesta conservará automáticamente el segmento y el panel podrá filtrarla por separado.

## Recomendación de investigación

No envíes el mismo cuestionario a todos los perfiles. Conservá la infraestructura centralizada, pero formulá preguntas específicas para cada segmento. Un guía, una agencia y un licenciado en turismo pueden compartir problemas generales, pero no tienen el mismo trabajo, poder de compra ni lenguaje operativo.

La encuesta está ordenada para reducir sesgo: primero pregunta por problemas y costos; recién después muestra posibles formatos de solución.

## Seguridad

- Cualquier visitante puede enviar una respuesta.
- Solo usuarios autenticados pueden leer o eliminar respuestas.
- La configuración visible es pública porque la encuesta necesita cargarla.
- Solo usuarios autenticados pueden editar la configuración.

Para campañas masivas conviene sumar CAPTCHA o rate limiting en una fase posterior.
