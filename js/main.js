document.addEventListener('DOMContentLoaded', () => {
    obtenerClima();
});

async function obtenerClima() {
    const API_KEY = '883085dc5bc8b8266ab402cba4521cde'; // El usuario debe reemplazar esto
    const lat = 7.1193;
    const lon = -73.1227;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;

    const widgetClima = document.getElementById('widget-clima');

    if (!widgetClima) {
        console.error('El widget del clima no se encontró en el DOM.');
        return;
    }

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error de red: ${response.status}`);
        }

        const data = await response.json();

        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        const icon = data.weather[0].icon;

        const htmlClima = `
            <div class="d-flex align-items-center justify-content-center">
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Icono del clima">
                <div class="ms-3">
                    <p class="h5">Clima en Bucaramanga</p>
                    <p class="h2">${temp}°C</p>
                    <p class="text-capitalize">${desc}</p>
                </div>
            </div>
        `;

        widgetClima.innerHTML = htmlClima;

    } catch (error) {
        console.error('Error al obtener el clima:', error);
        widgetClima.innerHTML = '<p class="text-danger">No se pudo cargar el clima en este momento.</p>';
    }
}
