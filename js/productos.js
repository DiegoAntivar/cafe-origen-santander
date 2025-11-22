document.addEventListener('DOMContentLoaded', () => {

    class ProductoCafe {
        constructor({ id, nombre, perfil, precio, imagen }) {
            this.id = id;
            this.nombre = nombre;
            this.perfil = perfil;
            this.precio = precio;
            this.imagen = imagen;
        }

        render() {
            const formatter = new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0
            });

            return `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${this.imagen}" class="card-img-top" alt="${this.nombre}">
                        <div class="card-body">
                            <h5 class="card-title">${this.nombre}</h5>
                            <p class="card-text">${this.perfil}</p>
                            <p class="card-text fw-bold">${formatter.format(this.precio)}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    async function cargarProductos() {
        const contenedor = document.getElementById('contenedor-productos');
        if (!contenedor) {
            console.error('El contenedor de productos no se encontró en el DOM.');
            return;
        }

        try {
            const response = await fetch('data/cafes.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const cafes = await response.json();

            let productosHTML = '';
            for (const cafeData of cafes) {
                const producto = new ProductoCafe(cafeData);
                productosHTML += producto.render();
            }
            contenedor.innerHTML = productosHTML;

        } catch (error) {
            console.error('Error al cargar los productos:', error);
            contenedor.innerHTML = '<p class="text-danger">No se pudieron cargar los productos. Intente más tarde.</p>';
        }
    }

    cargarProductos();
});

$(document).on('mouseenter', '.card', function() {
    // Usar .fadeTo() para un efecto suave
    $(this).fadeTo(200, 0.85);
}).on('mouseleave', '.card', function() {
    $(this).fadeTo(200, 1.0);
});
