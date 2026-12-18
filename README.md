# Portafolio

Sitio personal de **Diego Aceituno**, Analista Programador y Desarrollador Fullstack. Next.js 16
(App Router) + TypeScript + Tailwind CSS v4, bilingüe (`/es`, `/en`) y 100 % estático. Pensado para
GitHub Pages.

## Desarrollo

Requiere Node ≥ 20.9 (recomendado 22 LTS).

```bash
npm install
npm run dev      # http://localhost:3000 → redirige a /es o /en según el navegador
npm run lint
npm run build
```

## Dónde editar el contenido

| Qué | Archivo |
| --- | --- |
| Nombre, iniciales, handle, prompt, correo, foto, redes, ciudad y zona horaria | `src/content/site.ts` |
| Mis trabajos (placas de la pared y demos) | `src/content/sheets.ts` (capturas en `public/prototypes/<slug>/`) |
| Textos de la interfaz, presentación y etapas (ES / EN) | `src/i18n/dictionaries/es.json` y `en.json` |
| Colores y tipografías | tokens en `src/app/globals.css`, fuentes en `src/app/[locale]/layout.tsx` |
| Escena 3D (cámara, etapas, pared, lluvia de código) | `src/lib/site-builder.ts` (fotogramas clave al principio) |

Los dos diccionarios deben tener las mismas claves: TypeScript falla el build si falta una.

### Foto

La foto está en `public/foto.jpg` y se activa con `photo: "/foto.jpg"` en `site.ts` (se muestra en
blanco y negro con un tinte acero). Si dejas `photo` vacío, la presentación muestra las iniciales en
una placa 3D del mismo estilo.

### Diseño

Estética de terminal en 3D: grafito azulado, código en acero y hielo, y un solo acento ámbar (como
los monitores de fósforo ámbar, la alternativa histórica al verde). Solo tema oscuro. Titulares,
etiquetas y código en Martian Mono (titulares semicondensados con `[font-stretch:87.5%]`); texto
corrido en IBM Plex Sans. Tokens de color y utilidades (`label`, `link-underline`, `caret`,
`btn-primary`) en `globals.css`. La imagen para redes (`opengraph-image.tsx`) usa la mono desde
`src/assets/fonts/` (licencia OFL).

### La landing: una web que se arma en 3D

La landing muestra cómo se construye una web: una página se arma en 3D mientras se hace scroll, sin
videos ni secuencias de imágenes (geometría, luz, sombras y reflejos calculados en el navegador).
`HomeExperience` pone un canvas fijo detrás de las secciones de texto; cada sección que llega bajo
el header avanza en 1 la línea de tiempo de la escena (`src/lib/site-builder.ts`; three.js va en su
propio chunk y se carga después de pintar):

0. **Presentación** (`HeroIntro` en `Hero.tsx`): foto o iniciales en una placa 3D (`PhotoCard`),
   prompt `whoami`, titular que se decodifica (`DecodeText`), bajada y contacto. Al lado, el marco
   de la página flota en el aire.
1. **Estructura**: un cursor ámbar dibuja el esqueleto (HTML).
2. **Capas**: HTML, CSS y JS se separan en profundidad, con etiquetas que siguen a cada capa.
3. **Diseño**: los bloques toman volumen, color y sombra; la página se recuesta como una maqueta.
4. **Movimiento**: la cámara la recorre mientras las tarjetas flotan.
5. **Lanzamiento**: la página se levanta terminada y una onda recorre el piso.
6. **Mis trabajos**: la página despega y suben del piso las placas con cada trabajo (ver abajo).
7. **Contacto** (`Contact`): una terminal con datos, correo y redes; la cámara se aleja.

Alrededor de todo cae una lluvia de código (símbolos, no katakana) que hace de telón. El mouse, o el
giroscopio en celular (en iPhone, después de tocar "Mover con el celular"), inclina la cámara; mouse,
dedo y giroscopio se leen una sola vez en `src/lib/motion.ts`. Con `prefers-reduced-motion` no hay
animación propia, solo la que mueve el scroll. Sin WebGL quedan los textos. En escritorio el texto
va a la izquierda y la escena a la derecha; en celular la escena va arriba y el texto abajo. El panel
de la presentación cabe sin scroll en 1366×657, 1440×789 y 1920×953.

### Mis trabajos

Cada trabajo se define como un objeto `Sheet` en `src/content/sheets.ts`: **API Tienda** (trabajo de
datos) y cuatro sitios publicados (trabajos visuales): **Juria**, **Sellside**, **PCCIELOS** y
**MEC Sistemas Eléctricos**. API Tienda lleva su placa con el título y la lista, y al hacer clic abre
su demo con la tabla de tareas, el stack y el enlace al repositorio.

Para agregar un trabajo visual (`pages`), sube sus capturas y define su geometría (ver
`scripts/capture-showcase.mjs`). Cada trabajo aparece como una placa de vidrio en la pared 3D (con
`thumb.jpg` o, si no tiene capturas, su título y una lista) y al hacer clic abre su demo
(`ProjectDialog` en `ProjectViewer.tsx`): un diálogo a pantalla completa que entra girando en 3D,
con ← → para pasar de un trabajo a otro y Esc para cerrar.

- **Trabajos visuales** (`pages`): el sitio en celular (izquierda) y escritorio (derecha), en
  perspectiva. Scroll sincronizado sección a sección, anotaciones numeradas ("Decisiones de
  diseño"), variantes A/B/C, modo "En vivo" (iframe, solo con `liveUrl`) y recorrido automático.
  La ficha (rol, anotaciones, tipografías, paleta, stack) es una columna desde `lg` y un panel
  desplegable ("Ficha") en pantallas menores; en celular se ve un dispositivo a la vez. Sin `fonts`
  no se muestra la ficha de diseño.
- **De datos** (`table`): lista de tareas y herramientas. Un trabajo solo con `table` se muestra
  como esa lista; si tiene `pages` y `table`, la tabla va en la ficha junto a la vista del sitio.

Cada trabajo visual necesita en `public/prototypes/<slug>/` capturas JPEG de página completa:
`desktop.jpg` (1280 de ancho), `mobile.jpg` (390 de ancho a 1.6x = 624 px) y `thumb.jpg` (el recorte
1280×800 de arriba de `desktop.jpg`, a 960×600). Además necesita su entrada en
`src/content/showcase-geometry.json`. Las capturas y la geometría las genera
`scripts/capture-showcase.mjs` (Playwright con Chrome; si no está Chrome, `CHROME_CHANNEL=msedge`
usa Edge. Instrucciones en su encabezado). Genera `desktop.jpg`, `mobile.jpg`, `thumb.jpg` y la
geometría. Si una página cambia, hay que recapturar. La lista de páginas a capturar va en un JSON
fuera del repo (las rutas pueden llevar nombres reales de clientes). El campo `css` del target sirve
para ocultar chats flotantes o banners que no deben salir en la captura.

## Estructura

- `src/app/[locale]/layout.tsx`: `<html>`, fuentes, header y metadata por idioma (hreflang, Open
  Graph). `src/app/[locale]/page.tsx`: la landing.
- `src/app/page.tsx`: la raíz `/` redirige a `/es/` (en un sitio estático no hay servidor que
  detecte el idioma del navegador).
- `src/proxy.ts`: redirige `/` al idioma preferido (`Accept-Language`), pero solo en `npm run dev`;
  el export estático lo ignora.
- `src/app/sitemap.ts`, `robots.ts`, `icon.svg`, `[locale]/opengraph-image.tsx`: SEO.
- `src/lib/asset.ts`: antepone el `basePath` a las rutas de `/public`. Úsalo en todo `src` de
  `next/image`, `<img>` o texturas.

## Deploy

`.github/workflows/deploy.yml` compila el sitio (`output: "export"`) y lo publica en GitHub Pages
en cada push a `main`. Si el repo no se llama `<usuario>.github.io`, el sitio vive bajo
`/<repo>`: `next.config.ts` calcula ese `basePath` a partir del nombre del repo, y el workflow le
pasa la URL de Pages en `NEXT_PUBLIC_SITE_URL` para el sitemap y las URLs canónicas.

Recuerda actualizar `links.repo` en `src/content/site.ts` si el nombre del repositorio cambia. Para usar un dominio propio: configúralo en *Settings → Pages → Custom domain* y el
workflow tomará la nueva URL. Si el sitio queda en la raíz del dominio, hay que dejar `basePath`
vacío.
