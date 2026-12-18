/*
 * Catálogo de libros: categorías, buscador, orden y precio sobre la grilla
 * de Isotope, y la vista rápida con los datos del libro que se tocó.
 * Una categoría se puede abrir desde otra página con product.html#mujeres.
 */
(function ($) {
    "use strict";

    var $grilla = $('.isotope-grid');
    if ($grilla.length === 0) return;

    var $botones = $('.filter-tope-group button');
    var $buscador = $('input[name="search-product"]');
    var $vacio = $('.js-sin-resultados');
    var sinAnimacion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var ORDENES = {
        'original-order': { sortBy: 'original-order', sortAscending: true },
        'nombre': { sortBy: 'nombre', sortAscending: true },
        'precio-asc': { sortBy: 'precio', sortAscending: true },
        'precio-desc': { sortBy: 'precio', sortAscending: false }
    };

    var filtro = { categoria: '*', min: -Infinity, max: Infinity, texto: '' };

    /** Minúsculas y sin tildes, para que "jovenes" encuentre "jóvenes". */
    function normalizar(texto) {
        return String(texto).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
    }

    function nombreDe(item) {
        return $(item).find('.js-name-b2').text().trim();
    }

    function precioDe(item) {
        return parseFloat($(item).find('.block2-txt-child1 .stext-105').text().replace(/[^0-9.]/g, ''));
    }

    function pasaFiltro(item) {
        var $item = $(item);
        if (filtro.categoria !== '*' && !$item.is(filtro.categoria)) return false;

        var precio = precioDe(item);
        if (!(precio > filtro.min && precio <= filtro.max)) return false;

        if (filtro.texto === '') return true;
        var donde = normalizar(nombreDe(item) + ' ' + ($item.attr('data-autor') || ''));
        return donde.indexOf(filtro.texto) !== -1;
    }

    $grilla.isotope({
        itemSelector: '.isotope-item',
        layoutMode: 'fitRows',
        percentPosition: true,
        transitionDuration: sinAnimacion ? 0 : '0.4s',
        filter: function () { return pasaFiltro(this); },
        getSortData: {
            nombre: function (item) { return normalizar(nombreDe(item)); },
            precio: function (item) { return precioDe(item); }
        }
    });

    function aplicar() {
        $grilla.isotope();
        var quedan = $grilla.data('isotope').filteredItems.length;
        $vacio.prop('hidden', quedan > 0);
    }

    function marcarActivo($enlace) {
        $enlace.closest('ul').find('.filter-link').removeClass('filter-link-active');
        $enlace.addClass('filter-link-active');
    }

    function elegirCategoria(valor) {
        var $boton = $botones.filter('[data-filter="' + valor + '"]');
        if ($boton.length === 0) return false;

        filtro.categoria = valor;
        $botones.removeClass('how-active1');
        $boton.addClass('how-active1');
        aplicar();
        return true;
    }

    function categoriaDelEnlace() {
        var clave = window.location.hash.replace('#', '');
        return clave === '' ? '' : '.' + clave;
    }

    /* Categorías */
    $botones.on('click', function () {
        var valor = $(this).attr('data-filter');
        elegirCategoria(valor);

        var destino = valor === '*' ? window.location.pathname + window.location.search : '#' + valor.slice(1);
        window.history.replaceState(null, '', destino);
    });

    /* Buscador por título o autor */
    $buscador.on('input', function () {
        filtro.texto = normalizar($(this).val());
        aplicar();
    });

    /* Ordenar por */
    $('[data-orden]').on('click', function (e) {
        e.preventDefault();
        marcarActivo($(this));
        $grilla.isotope(ORDENES[$(this).attr('data-orden')] || ORDENES['original-order']);
    });

    /* Rango de precio: "10-20" es más de 10 y hasta 20; "20-" es más de 20 */
    $('[data-precio]').on('click', function (e) {
        e.preventDefault();
        marcarActivo($(this));

        var rango = $(this).attr('data-precio');
        if (rango === 'todos') {
            filtro.min = -Infinity;
            filtro.max = Infinity;
        } else {
            var partes = rango.split('-');
            filtro.min = parseFloat(partes[0]);
            filtro.max = partes[1] === '' ? Infinity : parseFloat(partes[1]);
        }
        aplicar();
    });

    /* Sin resultados: volver a mostrar todo */
    $('.js-quitar-filtros').on('click', function () {
        filtro.min = -Infinity;
        filtro.max = Infinity;
        filtro.texto = '';
        $buscador.val('');
        marcarActivo($('[data-precio="todos"]'));
        marcarActivo($('[data-orden="original-order"]'));
        $grilla.isotope(ORDENES['original-order']);
        $botones.filter('[data-filter="*"]').trigger('click');
    });

    /* Categoría pedida desde otra página (product.html#ninos) */
    elegirCategoria(categoriaDelEnlace());

    $(window).on('hashchange', function () {
        if (elegirCategoria(categoriaDelEnlace())) {
            $('html, body').animate({ scrollTop: $botones.first().offset().top - 120 }, sinAnimacion ? 0 : 400);
        }
    });

    /* Las portadas cambian el alto de las tarjetas al cargar */
    $(window).on('load', function () {
        $grilla.isotope('layout');
    });

    /* Vista rápida: muestra el libro que se tocó */
    $('.js-show-modal1').on('click', function () {
        var $item = $(this).closest('.isotope-item');
        if ($item.length === 0) return;

        var $modal = $('.js-modal1');
        var titulo = nombreDe($item);
        var autor = $item.attr('data-autor') || '';

        $modal.find('.js-name-detail').text(titulo);
        $modal.find('.mtext-106').first().text($item.find('.block2-txt-child1 .stext-105').text().trim());
        $modal.find('.js-descripcion-detalle').text($item.attr('data-descripcion') || '');
        $modal.find('.js-autor-detalle').text(autor === '' ? '' : 'Por ' + autor).prop('hidden', autor === '');
        $modal.find('.js-portada-detalle').attr({
            src: $item.find('.block2-pic img').attr('src'),
            alt: 'Portada de ' + titulo
        });
        $modal.find('.num-product').val(1);
    });

})(jQuery);
