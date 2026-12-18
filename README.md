# Librería · catálogo web

Catálogo en línea para la Librería Plenitud de Cristo: catálogo con filtros, ficha de producto y carrito de compras. Funciona entero en el navegador, sin servidor detrás. Fue un proyecto de la universidad en 2024, en equipo y para un cliente real: adaptamos una plantilla y yo me encargué del frontend. En 2026 lo optimicé: la portada pasó de 20,9 MB a 3,5 MB.

**In English:** online catalog for the Librería Plenitud de Cristo bookstore: product catalog with category, search, sort and price filters, quick view and a shopping cart that recalculates totals, running entirely in the browser. A 2024 university team project for a real client: we adapted a template and I built the front end. In 2026 I optimized it: the home page went from 20.9 MB to 3.5 MB.

**En vivo:** <https://rodx99.github.io/Libreria/>

![Inicio del catálogo](docs/captura.jpg)

## Qué incluye

- `index.html`: inicio con carrusel y catálogo de 19 libros.
- `product.html`: página de libros. Se filtra por categoría (Mujeres, Hombres, Jóvenes, Niños y Vida cristiana), se busca por título o autor, se ordena por nombre o precio y se acota por rango de precio, todo sin recargar la página. Cada categoría tiene su enlace, por ejemplo `product.html#ninos`.
- Vista rápida: muestra la portada, el precio, el autor y la descripción del libro que se toca.
- `shoping-cart.html`: carrito que recalcula los totales al cambiar las cantidades. Es una demostración: no procesa pagos.

La API de inventario y ventas es otro proyecto: [libreria-api](https://github.com/Rodx99/libreria-api).

## Tecnologías

HTML, CSS y JavaScript con Bootstrap, jQuery, Isotope (filtros y orden), Slick (carruseles), Select2 y SweetAlert. La lógica propia del catálogo está en `js/catalogo.js` y la del carrito en `js/carrito.js`.

## Verlo en tu computadora

```bash
git clone https://github.com/Rodx99/Libreria.git
cd Libreria
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Autor

Rodrigo Robles López · [Portafolio](https://rodx99.github.io/Rodx/) · [GitHub](https://github.com/Rodx99)
