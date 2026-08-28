# Cocina La Abundancia

Landing page estática para un restaurante mexicano, con catálogo interactivo y pedidos por WhatsApp.

## Estructura

- `index.html`: estructura, textos, SEO, JSON-LD y menús visuales.
- `styles.css`: estilos globales.
- `js/`: módulos JavaScript cargados directamente desde `index.html`.
- `menu-data.js`: productos, categorías, precios, horarios y ubicación.
- `Portada.png` y `Portada.webp`: imágenes del hero.
- `robots.txt`, `sitemap.xml` y `.nojekyll`: archivos de publicación.
- `scripts/`: herramientas de mantenimiento, como la generación de JSON-LD.
- `archive/`: archivos históricos locales; no forma parte del sitio publicado.

## Desarrollo local

No hay build step ni dependencias de npm. Para previsualizar el sitio:

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000`.

El sitio necesita conexión a internet para Leaflet, Google Maps y las imágenes de Cloudinary.

## Actualizaciones

- Cambios de contenido y SEO: `index.html`.
- Precios, disponibilidad o productos: `menu-data.js`.
- Cambios visuales: `styles.css`.
- Cambios de comportamiento: módulos dentro de `js/`.
- Cambios en datos de menú o negocio: sincronizar también el JSON-LD inline de `index.html` usando `scripts/build-jsonld.mjs`.

## Deploy

Cada push a `main` ejecuta `.github/workflows/deploy.yml`. El workflow prepara un artefacto con únicamente los archivos necesarios para producción; la carpeta local `archive/` y la documentación no se publican.

Sitio publicado: `https://israeltiburcio-ai.github.io/Cocina-la-abundancia---Men-/`
