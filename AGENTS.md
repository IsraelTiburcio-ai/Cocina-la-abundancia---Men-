# AGENTS.md — Cocina La Abundancia

## Propósito

Landing page estática para un restaurante mexicano con catálogo interactivo y flujo de pedido por WhatsApp. No hay framework, package manager, build step, tests ni linter.

## Estructura del proyecto

- `index.html`: markup, metadatos SEO, JSON-LD inline, enlaces de WhatsApp y menús visuales.
- `styles.css`: estilos globales. Si cambia, actualiza su query string de cache busting en `index.html`.
- `js/`: módulos ES cargados directamente desde `js/main.js`.
  - `main.js`: entrypoint e inicialización.
  - `dom.js`: referencias DOM.
  - `state.js`: estado global y persistencia.
  - `availability.js`: horarios y disponibilidad.
  - `cart.js`: carrito, totales, distancia y envío.
  - `menu-render.js`: chips, productos, menús landing y carrito.
  - `map-picker.js`: mapa Leaflet y ubicación.
  - `checkout.js`: formulario y validación.
  - `whatsapp.js`: construcción y apertura del pedido.
  - `navigation.js`: navegación móvil y revelado por scroll.
- `menu-data.js`: fuente de datos de productos, categorías, precios, horarios y ubicación. Expone `window.MENU_DATA` y exporta `MENU_DATA`.
- `scripts/build-jsonld.mjs`: genera el JSON-LD a partir de `menu-data.js`; usa su salida para actualizar el bloque JSON-LD inline de `index.html` cuando cambien datos de menú o negocio.
- `Portada.png` y `Portada.webp`: imágenes del hero.
- `robots.txt`, `sitemap.xml` y `.nojekyll`: archivos de publicación.
- `archive/`: respaldo local de recursos históricos no referenciados. Está ignorado y no debe usarse como runtime.
- `.agents/`: herramientas locales de la sesión; no forma parte del sitio.
- `.github/workflows/deploy.yml`: prepara y publica el artefacto de producción.

## Reglas funcionales

- Los precios están en MXN como enteros.
- El envío usa `$10/km` desde `MENU_DATA.businessLocation`.
- El empaque usa `$10/item`; pickup tiene cargo fijo de `$0`.
- La persistencia usa `cla_order_state_v3` con TTL de 24 horas.
- La categoría funcional `pozole-pancita` y el ancla `#pozole` no deben renombrarse sin actualizar todas sus referencias.
- La disponibilidad usa días JavaScript: `0=domingo` hasta `6=sábado`.
- Los modificadores viven en `menu-data.js` y usan `type: 'multi' | 'single'`.
- WhatsApp valida que la URL final no exceda 2000 caracteres.

## Identificadores importantes

- URL publicada: `https://israeltiburcio-ai.github.io/Cocina-la-abundancia---Men-/`
- Teléfono de pedidos: `525573342834`, con fuente principal en `js/whatsapp.js`.
- Si cambia el teléfono, actualiza también los enlaces `wa.me` y el JSON-LD.
- Mantén el `<title>` por debajo de 60 caracteres y la meta description por debajo de 160.

## Cache busting

`index.html` carga `styles.css` y `js/main.js` con query strings de versión. Incrementa la versión correspondiente cuando cambie cualquiera de esos archivos o su grafo de módulos.

## Deploy

- No hay staging: cada push a `main` puede publicar cambios.
- `.github/workflows/deploy.yml` copia a `_site` únicamente los archivos runtime y luego sube ese directorio a GitHub Pages.
- `archive/`, `.agents/`, documentación y scripts de mantenimiento no se publican.
- Si mueves o agregas un archivo necesario para runtime, actualiza la lista del workflow.

## Vista local

Desde la raíz del proyecto:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. La página necesita internet para Leaflet, Google Maps y Cloudinary.
