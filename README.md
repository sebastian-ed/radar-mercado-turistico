# Radar de Mercado Turístico — Constructor de subwebs V2

Esta versión transforma la aplicación en una plataforma centralizada de investigación de mercado. Las subwebs se crean, duplican, configuran y publican desde `admin.html`. Después de la instalación inicial no es necesario editar el código para incorporar nuevos segmentos.

## Funciones principales

### Constructor desde el panel administrador

- Crear una subweb nueva desde una estructura básica.
- Duplicar cualquier cuestionario existente para usarlo como plantilla.
- Definir nombre, descripción, portada, colores, textos y mensajes.
- Publicar o mantener una subweb como borrador.
- Vista previa privada de borradores.
- Crear, editar, activar, reordenar, duplicar y eliminar secciones.
- Crear, editar, activar, reordenar, duplicar y eliminar preguntas.
- Tipos de pregunta disponibles:
  - texto corto;
  - texto largo;
  - email;
  - teléfono;
  - número;
  - selección única;
  - selección múltiple;
  - escala numérica;
  - casilla de aceptación.
- Configurar opciones, ayudas, obligatoriedad, límites y campos visibles en la tabla.
- Eliminar una subweb con confirmación por frase.

### Respuestas y análisis

- Todas las respuestas se guardan en una sola base, identificadas por `segment_slug`.
- Cada subweb mantiene sus preguntas y respuestas separadas.
- Métricas por segmento.
- Filtros por texto y fecha.
- Gráficos dinámicos para preguntas cerradas.
- Detalle completo de cada respuesta.
- Exportación CSV y PDF.
- Eliminación individual de respuestas.

## Enlaces

- Panel administrador: `admin.html`
- Directorio público opcional: `index.html`
- Ejemplo de subweb: `index.html?segmento=agencias-viajes`

El panel genera y copia automáticamente los enlaces. No tenés que escribirlos manualmente.

## Instalación o actualización

1. Abrí Supabase.
2. Ingresá en **SQL Editor**.
3. Ejecutá completo `ACTUALIZAR_SUPABASE.sql`.
4. Verificá que exista al menos un usuario administrador en **Authentication → Users**.
5. Subí todos los archivos del ZIP a la raíz del repositorio de GitHub.
6. Confirmá que GitHub Pages publique la rama `main` desde la carpeta raíz.
7. Ingresá a `admin.html` y comenzá a crear segmentos.

El SQL es idempotente: sirve tanto para una instalación nueva como para actualizar la primera versión. Si encuentra respuestas de la tabla anterior, intenta migrarlas a la estructura dinámica sin eliminar el origen.

## Flujo recomendado para crear un segmento

1. Presioná **Nueva subweb**.
2. Escribí el nombre y el slug.
3. Elegí empezar desde cero o duplicar otra subweb.
4. Editá la portada y el cuestionario.
5. Usá **Vista previa** mientras esté en borrador.
6. Activá **Publicada** y guardá.
7. Copiá el enlace desde el panel y compartilo únicamente con el segmento correspondiente.

## Estructura de datos

- `market_survey_configs`: segmentos y configuración completa de cada subweb.
- `market_survey_responses`: respuestas dinámicas en formato JSON, separadas por segmento.

La versión anterior usaba campos fijos. Esta versión usa una estructura dinámica para que cada público pueda tener preguntas realmente diferentes sin modificar HTML, JavaScript ni SQL en cada alta.

## Seguridad

- Los visitantes solo pueden leer subwebs publicadas.
- Los borradores solo se pueden previsualizar con una sesión administrativa activa.
- Cualquier visitante puede enviar respuestas a una subweb publicada.
- Solo usuarios autenticados pueden crear, editar o eliminar subwebs y consultar respuestas.
- La anon key de Supabase es pública por diseño; la protección depende de las políticas RLS incluidas en el SQL.
