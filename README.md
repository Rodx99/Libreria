# Librería · catálogo web

Catálogo en línea para la Librería Plenitud Cristo: catálogo con filtros, ficha de producto y carrito de compras. Funciona entero en el navegador, sin servidor detrás. Fue un proyecto de la universidad en 2024, en equipo y para un cliente real: adaptamos una plantilla y yo me encargué del frontend. En 2026 lo optimicé: la portada pasó de 20,9 MB a 3,5 MB.

**In English:** online catalog for the Librería Plenitud Cristo bookstore: product catalog with filters, product page and shopping cart, running entirely in the browser. A 2024 university team project for a real client: we adapted a template and I built the front end. In 2026 I optimized it: the home page went from 20.9 MB to 3.5 MB.

**En vivo:** <https://rodx99.github.io/Libreria/>

![Inicio del catálogo](docs/captura.jpg)

## Qué incluye

- `index.html`: inicio con carrusel y catálogo que se filtra por categoría sin recargar la página.
- `product.html`: ficha de producto con galería de imágenes.
- `shoping-cart.html`: carrito de compras.

La API de inventario y ventas es otro proyecto: [libreria-api](https://github.com/Rodx99/libreria-api).

## Tecnologías

HTML, CSS y JavaScript con Bootstrap, jQuery, Isotope (filtros), Slick (carruseles) y Select2.

## Verlo en tu computadora

```bash
git clone https://github.com/Rodx99/Libreria.git
cd Libreria
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Autor

Rodrigo Robles López · [Portafolio](https://rodx99.github.io/Rodx/) · [GitHub](https://github.com/Rodx99)
