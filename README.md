# Mi Música Gym

Reproductor de música **local** para entrenar. Funciona en Android como app instalable (PWA), sin internet y sin cuentas.

- Tus canciones se guardan en el propio teléfono (no se suben a ningún lado).
- Sigue sonando con la pantalla bloqueada, con controles en la pantalla de bloqueo.
- Temporizador de descanso entre series, listas por rutina, favoritas y búsqueda.
- La música sale de **una sola carpeta**: eliges la carpeta y la app lee solo los audios que están en ella (sin subcarpetas ni otros archivos). Al elegir otra carpeta, reemplaza la biblioteca.
- Lee título y artista de las etiquetas del MP3.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube estos archivos (en la web: **Add file → Upload files**).
2. Ve a **Settings → Pages** y en **Source** elige **GitHub Actions**.
3. El workflow `.github/workflows/pages.yml` publica la app con cada cambio en `main` (también puedes lanzarlo desde la pestaña **Actions**). La dirección será `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Si la carpeta `.github` no se sube (es oculta), usa **Add file → Create new file**, escribe `.github/workflows/pages.yml` como nombre y pega el contenido.

## Instalar en Android

1. Abre esa dirección en **Chrome**.
2. Menú ⋮ → **Instalar aplicación** (o **Añadir a la pantalla de inicio**).
3. Abre la app, pulsa **Elegir carpeta** y selecciona la carpeta con tu música. Si añades canciones nuevas a esa carpeta, vuelve a elegirla para actualizar (se conservan favoritas y listas).
   Si tu teléfono no deja elegir carpetas, abre el selector y marca todos los archivos de audio de esa carpeta.

## Consejos

- Si la música se corta al bloquear el teléfono, en Ajustes → Batería quita las restricciones para Chrome (o para la app instalada).
- Si borras los datos del navegador, se borran las canciones guardadas. Conserva tus archivos originales.
- Para actualizar la app, sube los cambios y aumenta el número de versión de `CACHE` en `sw.js`.

## Estructura

- `index.html`: la app completa.
- `manifest.webmanifest`: nombre, colores e íconos para instalarla.
- `sw.js`: permite abrirla sin conexión.
- `icons/`: íconos de la app.
- `.github/workflows/pages.yml`: publica la app en GitHub Pages.
- `.nojekyll`: hace que GitHub Pages publique los archivos tal cual.
- `CHANGELOG.md`: historial de cambios.

Licencia: MIT.
