# InLoop Studios — Web Oficial (Multipágina)

## Estructura de páginas
- `index.html` — Portada principal (Hero + showcase full-bleed con video de *Shadows of Christmas Eve* + accesos editoriales + Quiénes somos + Contacto).
- `juegos/index.html` — Página dedicada a *Shadows of Christmas Eve* (Steam, itch.io, tráiler, key art, ficha técnica y gameplays de la comunidad en YouTube). Lista para sumar futuros títulos.
- `servicios/index.html` — Página editorial interactiva de servicios (`01–05`), portafolios individuales del equipo, motores y festivales.
- `novedades/index.html` — Novedades filtrables (`Todas`, `Juego`, `Eventos`, `Prensa`, `Comunidad`) con miniaturas reales de cada enlace.
- `novedades/actualizacion-demo-septiembre-2026/index.html` — Notas de actualización de la demo.

## Experiencia interactiva (`/experiencia/`)
Cuando reciban el código fuente compilado (con rutas relativas `./`) de la experiencia interactiva de *Shadows of Christmas Eve*:
1. Copia los archivos dentro de la carpeta `experiencia/` en la raíz de esta web.
2. Descomenta el botón `EXPERIENCIA INTERACTIVA` en `index.html` y en `juegos/index.html`.

## Prueba local
Abre la carpeta con Live Server (VS Code) o un servidor estático local (`python -m http.server`) para probar las rutas relativas entre páginas.
