# Cómo reemplazar las imágenes referenciales

La web se entrega con imágenes locales **referenciales** en SVG para que cargue rápido y no dependa de fotos externas.

## Servicios

Las referencias de servicios están en:

```text
assets/images/referenciales/
```

Para reemplazarlas, guarda una foto tuya (idealmente `.webp`) dentro de esa carpeta y cambia la ruta correspondiente en `js/config.js`.

Ejemplo:

```js
image: "assets/images/referenciales/estuco-veneciano-01.webp",
```

## Proyectos

Las referencias del portafolio están en:

```text
assets/images/proyectos/
```

Haz exactamente lo mismo: sube tu foto, luego cambia `image:` en el arreglo `projects` dentro de `js/config.js`.

## Recomendación de fotos

- Exporta cada foto en WebP.
- Tamaño recomendado: 1600 px de ancho como máximo.
- Mantén fotos horizontales si puedes, porque la galería usa proporción 4:3.
- Nombres simples: `fachada-surco-01.webp`, `microcemento-sala-01.webp`.
- Antes de subir, borra fotos desenfocadas, con clientes reconocibles sin permiso o con datos privados visibles.
