# BodorrioDay · Conchi & Sergio

Web de la boda de Conchi & Sergio (06 · 03 · 2027) en HTML + CSS + JavaScript.

## Cómo funciona

1. La web arranca con unas puertas cerradas y el botón «Toca para abrir».
2. Al hacer click, las puertas se abren y aparece la imagen de las montañas (`opening-horizontal.webp` en horizontal y `opening-vertical.webp` en vertical) con la fecha.
3. Al hacer click de nuevo («Toca para entrar») se pasa al menú de tarjetas.
4. El menú son cuatro cartas. Cada una abre una página dentro de la propia web (sin abrir pestañas nuevas):
   - **Ubicación**: mapa de Google incrustado y botón «Cómo llegar con Google Maps».
   - **El día**: horario (timeline vertical).
   - **Álbum**: imagen de vista previa y botón al álbum de Google Fotos (Google Fotos no permite incrustarse, así que ese enlace sí se abre fuera).
   - **Confirma tu asistencia**: formulario de Google incrustado.
5. En todas las páginas interiores hay un botón con forma de casa (arriba a la izquierda) para volver al menú. El botón «atrás» del móvil también vuelve al menú.

## Estructura

- `index.html` → estructura de la web y contenido de las secciones.
- `css/styles.css` → estética, responsive, animación 3D de las puertas y timeline.
- `js/app.js` → interacción de apertura de las puertas.
- `assets/doors-horizontal.webp` / `assets/doors-vertical.webp` → puertas para pantallas horizontales y verticales (móvil).
- `assets/opening-horizontal.webp` / `assets/opening-vertical.webp` → imagen que se descubre al abrir las puertas (horizontal y vertical).
- `assets/larache.webp` → ilustración de la carta Ubicación.
- `assets/dia.webp` → ilustración de la carta El día.
- `assets/album.webp` → ilustración de la carta Álbum.
- `assets/rsvp.webp` → ilustración de la carta Confirma tu asistencia.

## Cómo editar

- **Alto del formulario**: variable `--form-height` en `.embed--form` de `css/styles.css` (si el formulario se corta o sobra espacio).
- **Horarios del timeline**: en `index.html`, dentro de `<ol class="timeline">`, cada `<li>` tiene una hora (`<time>`) y un texto (`<span>`).
- **Cartas**: en `index.html`, cada `<a class="card">` tiene tipo (`card__type`), título, ilustración (`card__art`), banner, estrellas y texto de efecto. Para cambiar la ilustración de una carta, sustituye el archivo correspondiente de `assets/` manteniendo el nombre.
- **Imágenes**: sustituye los archivos de `assets/` manteniendo el mismo nombre.
- **Colores y tipografías**: variables `:root` al principio de `css/styles.css`.

## Abrir en VS Code

1. Abre esta carpeta en VS Code.
2. Instala/usa la extensión **Live Server** si la tienes.
3. Botón derecho sobre `index.html`.
4. `Open with Live Server`.

También puedes abrir `index.html` directamente en el navegador, aunque Live Server es más cómodo para desarrollar.

## Enlaces configurados

Ubicación (Google Maps):
https://maps.app.goo.gl/ZQ5xn4k7MBup7bTv6

Álbum:
https://photos.app.goo.gl/dNABcMGMeyC4RzkK8

Confirmar asistencia (formulario):
https://docs.google.com/forms/d/e/1FAIpQLScTw8RaUpifQoXJpc_rjD3cHVzClT2eEHlQMMsR7kpNb4SPkA/viewform?usp=dialog
