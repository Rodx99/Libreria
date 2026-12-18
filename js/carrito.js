/*
 * Carrito: recalcula el total de cada fila, el subtotal y el total al cambiar
 * las cantidades. El envío no se cobra porque no hay métodos de envío.
 */
(function ($) {
    "use strict";

    var $tabla = $('.table-shopping-cart');
    if ($tabla.length === 0) return;

    function leerPrecio(texto) {
        return parseFloat(String(texto).replace(/[^0-9.]/g, '')) || 0;
    }

    function cantidadDe($fila) {
        var cantidad = parseInt($fila.find('.num-product').val(), 10);
        return isNaN(cantidad) || cantidad < 0 ? 0 : cantidad;
    }

    function recalcular() {
        var subtotal = 0;
        $tabla.find('.table_row').each(function () {
            var $fila = $(this);
            var total = leerPrecio($fila.find('.js-precio').text()) * cantidadDe($fila);
            $fila.find('.js-total-fila').text('$ ' + total.toFixed(2));
            subtotal += total;
        });
        $('.js-subtotal, .js-total').text('$' + subtotal.toFixed(2));
    }

    /* Los botones + y - (main.js) cambian la cantidad antes de que llegue este clic */
    $tabla.on('click', '.btn-num-product-down, .btn-num-product-up', recalcular);
    $tabla.on('input change', '.num-product', recalcular);

    /* Es una demostración: el formulario no se envía y el pago no se procesa */
    var $formulario = $tabla.closest('form');
    $formulario.on('submit', function (e) {
        e.preventDefault();
        recalcular();
    });

    $('.js-pagar').on('click', function (e) {
        e.preventDefault();
        swal('Pago de demostración', 'Este catálogo fue un proyecto de la universidad: no procesa pagos.', 'info');
    });

    recalcular();

})(jQuery);
