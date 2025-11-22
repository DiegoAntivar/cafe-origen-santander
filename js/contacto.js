$(document).ready(function() {

    $('#formulario-contacto').on('submit', function(event) {
        event.preventDefault();

        // Bootstrap 5 validation classes are handled automatically by the browser if `novalidate` is not used.
        // We add our custom validation logic here.
        if (validarFormulario()) {
            $(this).fadeOut();
            $('#mensaje-exito').fadeIn();
        }
    });

    function validarFormulario() {
        let esValido = true;
        const emailRegex = /^\S+@\S+\.\S+$/;

        // Reset validation states
        $('.form-control, .form-select, .form-check-input').removeClass('is-invalid');

        // Validate Nombre
        if ($('#nombre').val().trim() === '') {
            $('#nombre').addClass('is-invalid');
            esValido = false;
        }

        // Validate Email
        if (!emailRegex.test($('#email').val().trim())) {
            $('#email').addClass('is-invalid');
            esValido = false;
        }

        // Validate Telefono
        if ($('#telefono').val().trim() === '') {
            $('#telefono').addClass('is-invalid');
            esValido = false;
        }

        // Validate Motivo
        if ($('#motivo').val() === null || $('#motivo').val() === '') {
            $('#motivo').addClass('is-invalid');
            esValido = false;
        }

        // Validate Mensaje
        if ($('#mensaje').val().trim() === '') {
            $('#mensaje').addClass('is-invalid');
            esValido = false;
        }

        // Validate Terminos
        if (!$('#terminos').is(':checked')) {
            $('#terminos').addClass('is-invalid');
            esValido = false;
        }

        return esValido;
    }
});
