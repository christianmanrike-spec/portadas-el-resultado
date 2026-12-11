# Portadas El Resultado

Web para que el equipo descargue cada día las portadas de YouTube con la fecha ya puesta.

## Cómo funciona

- `assets/bases/` tiene las portadas **sin fecha** (1280×720).
- Al abrir la página, la web toma la fecha de Colombia, escribe la fecha en la franja amarilla y muestra solo los sorteos de ese día. Los festivos se calculan solos.
- Cada portada se descarga en JPG de 1280×720 y menos de 2 MB. El botón "Descargar todas" baja un .zip con las de ese día.
- Con las flechas o el calendario se pueden preparar las portadas de otro día.

## Cambiar el diseño de una portada

Reemplaza su imagen en `assets/bases/` por la nueva, **con el mismo nombre de archivo** (por ejemplo `loteria-meta.jpg`).
La imagen debe venir de Canva lista: logo ER puesto y franja de arriba vacía (1280×720 o 1672×941).
Si la exportas en PNG, cambia la extensión en `portadas.js`.

## Agregar una portada nueva

1. Sube la imagen a `assets/bases/` (sin espacios ni tildes en el nombre).
2. En `portadas.js` copia una línea parecida y cambia nombre, archivo, días y hora.

## Festivos

La web reconoce sola los festivos de Colombia. Cada portada tiene una regla en `portadas.js`:
- `"juega"`: sale aunque sea festivo (loterías, Baloto, MiLoto, chances diarios).
- `"no"`: no sale los festivos (Dorado Mañana, Dorado Tarde, Astro Sol, Fantástica Día, Dorado Noche de lunes a viernes).
- `"domingo"`: sale los festivos con horario de domingo (Dorado Noche de sábado y domingo).
- `"martes"`: si su día fue festivo, pasa al día siguiente (Cundinamarca y Tolima).

### Ajustes manuales en la página
- **Tipo de día**: Automático, Día normal, Hoy es festivo, o Ayer fue festivo (suma las loterías de ayer).
- **Agregar portada**: suma cualquier portada que no esté en pantalla.
- **✕** en una portada: la quita de ese día.

Estos ajustes solo aplican a la fecha elegida y se borran al recargar la página.

## Logo oficial

El logo ER ya viene en las imágenes de `assets/bases/`.

## Tipografía

La web usa **Museo Sans Rounded 900** si encuentra el archivo `assets/fuentes/MuseoSansRounded-900.woff2` (u `.otf`).
Si no está, usa Nunito Black, que es muy parecida.
Museo Sans Rounded es una fuente con licencia: súbela solo si la licencia de tu equipo lo permite.

## Publicar en GitHub Pages

1. En GitHub, crea un repositorio nuevo (por ejemplo `portadas`).
2. Sube todo el contenido de esta carpeta (Add file → Upload files).
3. Ve a Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`. Guarda.
4. En 1 o 2 minutos queda en `https://TU-USUARIO.github.io/portadas/`.

Nota: en el plan gratuito de GitHub, la página es pública para quien tenga el enlace.
