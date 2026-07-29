# Guía para publicar el proyecto con licencias separadas

Esta versión ya incluye todos los avisos y archivos necesarios. No requiere cambios en Supabase.

## Esquema aplicado

- **Cuestionarios, textos y metodología:** CC BY-NC-SA 4.0.
- **Código fuente propio:** Copyright © 2026 Sebastián E. Portillo. Todos los derechos reservados.
- **Respuestas y datos personales:** fuera de la licencia Creative Commons.
- **Bibliotecas externas:** conservan sus licencias originales.

## Archivos incorporados

- `LICENSE-CONTENT.md`: licencia y alcance de los contenidos.
- `SOFTWARE-NOTICE.md`: reserva de derechos del código fuente.
- `THIRD-PARTY-NOTICES.md`: dependencias y licencias externas.
- `licencia.html`: explicación pública accesible desde la web.
- `GUIA_LICENCIAS_Y_PUBLICACION.md`: este instructivo.

También se actualizaron `index.html`, `admin.html`, `styles.css`, `app.js`, `admin.js`, `segment-config.js`, `config.js` y `README.md`.

## Paso 1 — Revisar el nombre del titular

El paquete utiliza **Sebastián E. Portillo** como titular visible. Para usar nombre y apellido completos, buscar en todos los archivos:

```text
Sebastián E. Portillo
```

y reemplazarlo por la denominación deseada antes de publicar. Conviene que la misma forma se mantenga en todos los avisos.

## Paso 2 — Hacer una copia del repositorio actual

En GitHub, descargar una copia del repositorio o conservar el ZIP anterior. El cambio no afecta la base de datos, pero reemplaza archivos públicos.

## Paso 3 — Subir los archivos

### Mediante la web de GitHub

1. Abrir el repositorio `radar-mercado-turistico`.
2. Elegir **Add file → Upload files**.
3. Arrastrar todos los archivos de este paquete, incluidos los nuevos archivos `.md` y `licencia.html`.
4. Confirmar que se reemplacen los archivos existentes.
5. Escribir el commit:

```text
Agregar licencias separadas para contenidos y software
```

6. Presionar **Commit changes**.

### Mediante Git

```bash
git add .
git commit -m "Agregar licencias separadas para contenidos y software"
git push origin main
```

## Paso 4 — No usar el selector automático de licencia de GitHub

No elegir MIT, GPL, Apache ni Creative Commons desde el selector general del repositorio. Este proyecto utiliza un esquema mixto. Los archivos específicos ya describen qué régimen se aplica a cada parte.

En particular, no renombrar `LICENSE-CONTENT.md` como `LICENSE`, porque GitHub podría interpretar erróneamente que Creative Commons cubre también el código fuente.

## Paso 5 — Esperar la publicación de GitHub Pages

Después del commit:

1. Abrir **Actions** y verificar que la publicación termine correctamente.
2. Recargar la web con `Ctrl + F5`.
3. Revisar el pie de página del formulario.
4. Abrir `licencia.html` desde el enlace **Ver alcance, atribución y exclusiones**.
5. Ingresar al panel administrador y verificar su aviso inferior.

## Paso 6 — Verificar los enlaces públicos

Comprobar:

- `https://sebastian-ed.github.io/radar-mercado-turistico/licencia.html`
- `https://sebastian-ed.github.io/radar-mercado-turistico/LICENSE-CONTENT.md`
- `https://sebastian-ed.github.io/radar-mercado-turistico/SOFTWARE-NOTICE.md`
- `https://sebastian-ed.github.io/radar-mercado-turistico/THIRD-PARTY-NOTICES.md`

## Paso 7 — Configuración recomendada del repositorio

Mantener el repositorio público solo si se acepta que otros usuarios puedan visualizarlo y realizar forks dentro de GitHub. La reserva de derechos limita la reutilización jurídica del software, pero no vuelve privado el código. Para impedir el acceso al código fuente, el repositorio debe ser privado y GitHub Pages debería desplegarse mediante otro flujo compatible.

## Paso 8 — Nuevos materiales

Cuando se incorporen preguntas, textos o documentación propios, quedarán bajo CC BY-NC-SA 4.0 si forman parte del alcance descrito. Cuando se incorpore código propio, quedará bajo la reserva de derechos. Los materiales de terceros deben registrarse en `THIRD-PARTY-NOTICES.md`.

## Advertencia

La licencia CC BY-NC-SA 4.0 es irrevocable para quienes hayan recibido los contenidos bajo sus términos. Esta estructura es una implementación práctica y no sustituye una revisión legal profesional.
