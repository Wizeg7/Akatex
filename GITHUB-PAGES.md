# Prueba en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `akatex-web`.
2. Sube **el contenido de esta carpeta**; no subas el ZIP dentro de otro ZIP.
3. En GitHub entra a `Settings` → `Pages`.
4. En **Build and deployment**, selecciona `Deploy from a branch`.
5. Elige `main` y `/ (root)`; guarda.
6. GitHub te mostrará una URL parecida a `https://tuusuario.github.io/akatex-web/`.
7. Copia esa URL en `js/config.js`, dentro de `siteUrl`, sin barra al final.

> GitHub Pages sirve para pruebas y demostraciones. No aplica el archivo `_headers`, por lo que las cabeceras de seguridad incluidas se usan cuando publiques en Cloudflare Pages, Netlify o un hosting que las soporte.

Cuando compres el dominio, actualiza también `siteUrl`, `robots.txt`, `sitemap.xml` y las etiquetas Open Graph.
