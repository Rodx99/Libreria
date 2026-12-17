# Librería · catálogo web

Frontend de una tienda en línea para una librería: catálogo con filtros, ficha de producto y carrito de compras. Funciona entero en el navegador, sin servidor detrás. Lo hice en 2024.

**In English:** front end of an online bookstore, built in 2024: product catalog with filters, product page and shopping cart. It runs entirely in the browser, with no back end.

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
