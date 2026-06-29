# AKATEX — Web comercial mejorada

Web estática, rápida y editable para AKATEX Revestimientos y Texturas. Construida con HTML, CSS y JavaScript puro; no usa frameworks ni dependencias externas.

## Datos ya configurados

- WhatsApp: **981 804 668**
- Atención: **Lunes a viernes, 8:00 a. m. a 6:00 p. m. · Sábados, 8:00 a. m. a 1:00 p. m.**
- Cobertura: **Lima y provincias**
- Para provincias: la cotización contempla viaje, estadía y otros gastos necesarios según el proyecto.
- Correo y redes sociales: pendientes, por eso no se muestran todavía.

## Abrir la web en tu PC

Dentro de esta carpeta ejecuta:

```bash
python -m http.server 8080
```

Luego abre:

```text
http://localhost:8080
```

## Qué archivos puedes editar

### Datos del negocio

Abre `js/config.js` para cambiar:

- WhatsApp, correo, horario y zonas.
- Servicios.
- Textos de cobertura y presupuesto.
- Imágenes de servicios y proyectos.
- URL de GitHub Pages o dominio final.

### Fotos

Lee `assets/images/REEMPLAZAR-FOTOS-AQUI.md`.

Actualmente la web usa imágenes locales **referenciales**, marcadas visualmente como “Referencial”, para no hacer pasar imágenes ajenas como trabajos reales de AKATEX.

### Logo

El logo ya está colocado en:

```text
assets/logo-akatex.png
```

## Publicar para prueba

Lee `GITHUB-PAGES.md` para subirla a GitHub Pages.

## SEO antes de publicar con dominio

Cuando compres un dominio:

1. Coloca la URL final en `js/config.js` → `siteUrl`.
2. Actualiza `robots.txt` y `sitemap.xml` con ese dominio.
3. Cambia la imagen Open Graph en el `<head>` de las páginas cuando tengas una foto/imagen de marca final.
4. Agrega correo y redes sociales reales si deseas mostrarlos.

## Seguridad y privacidad

- La web no guarda datos ni usa base de datos.
- El formulario valida campos en el navegador y abre WhatsApp con un mensaje preparado.
- Incluye honeypot anti-bots y límite básico entre envíos.
- No contiene contraseñas, claves API ni secretos.
- `_headers` incluye reglas de seguridad para Netlify/Cloudflare Pages/hosting compatible.
- GitHub Pages **no** aplica `_headers`; úsalo solo para la demostración.

Si en el futuro conectas correo, CRM, pagos, formulario de servidor o analítica, se requerirá validación del lado servidor, protección CSRF, rate limiting y una política de privacidad actualizada.

## Páginas incluidas

- `index.html`: inicio y llamada a cotizar.
- `servicios.html`: catálogo detallado de servicios.
- `proyectos.html`: portafolio filtrable y ampliable.
- `contacto.html`: formulario que prepara una cotización por WhatsApp.
- `politica-privacidad.html`: política simple.
