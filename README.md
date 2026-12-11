# 🏍️ Página de Motos

Tienda web de accesorios y repuestos para motos: catálogo con filtros, detalle de producto, carrito, tiendas, nosotros y contacto. Sitio estático (HTML + CSS + JavaScript puro), con tema claro/oscuro.

## Estructura

```
pagina-de-motos/
├── index.html      # Página principal (SPA con navegación por secciones)
├── css/style.css   # Estilos
├── js/app.js       # Lógica: productos, filtros, carrito, navegación
└── img/            # Imágenes de productos
```

## Cómo verla

No requiere instalación. Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Publicarla con GitHub Pages

1. En el repo: **Settings → Pages**
2. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`
3. Guarda y espera un minuto: quedará en `https://<tu-usuario>.github.io/pagina-de-motos/`

## Tecnologías

- HTML5, CSS3, JavaScript (vanilla)
- [Font Awesome](https://fontawesome.com/) y [Google Fonts](https://fonts.google.com/) (por CDN)
- Imágenes de ejemplo desde [Unsplash](https://unsplash.com/)
