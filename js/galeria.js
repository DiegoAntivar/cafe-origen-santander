/**
 * Inicialización de FancyBox para la galería
 * Maneja tanto imágenes como videos de manera interactiva
 */
Fancybox.bind('[data-fancybox="gallery"]', {
    // Configuración general
    Toolbar: {
        display: {
            left: ["infobar"],
            middle: [
                "zoomIn",
                "zoomOut",
                "toggle1to1",
                "rotateCCW",
                "rotateCW",
                "flipX",
                "flipY",
            ],
            right: ["slideshow", "thumbs", "close"],
        },
    },
    
    // Animaciones suaves
    animated: true,
    
    // Habilitar navegación con teclado
    keyboard: {
        Escape: "close",
        Delete: "close",
        Backspace: "close",
        PageUp: "next",
        PageDown: "prev",
        ArrowUp: "prev",
        ArrowDown: "next",
        ArrowRight: "next",
        ArrowLeft: "prev",
    },
    
    // Configuración para imágenes
    Image: {
        zoom: true,
        click: "toggleZoom",
        wheel: "zoom",
    },
    
    // Configuración específica para videos HTML5
    Html5video: {
        autoplay: true,
        controls: true,
        muted: false,
    },
    
    // Estilo del contador de elementos
    infobar: true,
    
    // Miniaturas navegables
    Thumbs: {
        autoStart: false,
    },
    
    // Transiciones
    showClass: "fancybox-zoomIn",
    hideClass: "fancybox-zoomOut",
    
    // Cerrar al hacer clic fuera del contenido
    closeButton: "top",
    dragToClose: true,
    
    // Loop infinito en la galería
    infinite: true,
});