// Inicial variables
// milomnz
const reminderInput = document.getElementById("reminderInput");
console.log("Usando getElementById para reminderInput");

const btnAdd = document.getElementById("btnAddReminder");
const btnRemove = document.getElementById("btnRemoveLast");
const cardsContainer = document.getElementById("cardsContainer");
const btnToggleTheme = document.getElementById("btnToggleTheme");
const btnChangeFont = document.getElementById("btnChangeFont");
const btnChangeFontArial = document.getElementById("btnChangeFontArial");




/**
 * 
 * 
 * Sección para temas
 * 
 */

// Variables para modo oscuro/claro
let isDarkMode = localStorage.getItem('darkMode') === 'true' || true;
applyTheme();

// Función para aplicar el tema
function applyTheme() {
    const navbar = document.querySelector('nav.navbar');
    console.log("Usando querySelector para navbar");
    
    const cardHeader = document.querySelector('.card-header');
    const footer = document.querySelector('footer');


    /**
     * 
     * 
     * En esta parte de cambio de temas se usan las diferentes propiedades
     * de classList para agregar o remover clases de Bootstrap dependiendo del modo seleccionado
     * para este caso en específico considero mas util usar toggle con un segundo parámetro booleano 
     * para asegurar que las clases se apliquen o remuevan correctamente sin importar el estado 
     * anterior, esto hace que el código sea más robusto y fácil de mantener.
     * 
     * Si es mas practico el toggle o el add con el remove depende del caso, en este caso el toggle con un
     * segundo parámetro booleano es mas eficiente para manejar ambos estados (claro y oscuro) sin necesidad 
     * de escribir código adicional para remover clases.
     * 
     */
    
    if (isDarkMode) {
        // Modo oscuro
        navbar.classList.toggle('bg-primary', false); // Remover bg-primary
        navbar.classList.toggle('bg-dark', true); // Añadir bg-dark
        cardHeader.classList.toggle('bg-light', false);
        cardHeader.classList.toggle('text-dark', false);
        cardHeader.classList.toggle('bg-dark', true);
        cardHeader.classList.toggle('text-white', true);
        footer.classList.toggle('bg-light', false);
        footer.classList.toggle('text-dark', false);
        footer.classList.toggle('bg-dark', true);
        footer.classList.toggle('text-white', true);
        btnToggleTheme.innerHTML = 'Cambiar a modo claro';
    } else {
        // Modo claro
        navbar.classList.remove('bg-dark');
        navbar.classList.add('bg-primary');
        cardHeader.classList.remove('bg-dark', 'text-white');
        cardHeader.classList.add('bg-light', 'text-dark');
        footer.classList.remove('bg-dark', 'text-white');
        footer.classList.add('bg-light', 'text-dark');
        btnToggleTheme.innerHTML = 'Cambiar a modo oscuro';
    }
    localStorage.setItem('darkMode', isDarkMode);
}

// listener para el botón del tema
btnToggleTheme.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    applyTheme();
});


/**
 * 
 * Zona de cambio de temas, uso del QuerySelectoAll
 * 
 * 
 */

function changeFont() {
    const paragraphs = document.querySelectorAll('p');
    console.log("Usando querySelectorAll para paragraphs");
    
    paragraphs.forEach(p => {
        p.style.fontFamily = 'Gabarito, sans-serif';
    });
}
function changeFontArial() {
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.fontFamily = 'Arial, sans-serif';
    });
}
// listener para el botón de cambiar fuente
btnChangeFont.addEventListener('click', changeFont);
btnChangeFontArial.addEventListener('click', changeFontArial);



/**
 * 
 * Sección para recordatorios, funciones de tarjetas
 * 
 */


// Función para agregar una tarjeta
btnAdd.addEventListener('click', () => {
    const text = reminderInput.value.trim();

    if (text === "") {
        alert("Por favor, escribe un recordatorio.");
        return;
    }

    // Crear el elemento div para la tarjeta
    const cardDiv = document.createElement('div');
    cardDiv.className = "card mb-2 reminder-card animate__animated animate__fadeIn"; // Asignación de clase bootstrap para estilizar
    
    // Contenido de la tarjeta
    cardDiv.innerHTML = `
        <div class="card-body d-flex justify-content-between align-items-center">
            <span>${text}</span>
            <button class="btn btn-sm btn-outline-danger btn-delete-this">&times;</button>
        </div>
    `;

    // Listener para el botón de eliminar en la tarjeta
    cardDiv.querySelector('.btn-delete-this').addEventListener('click', function() {
        cardDiv.remove();
    });

    // Agregar al contenedor
    cardsContainer.appendChild(cardDiv);

    // Limpiar el input
    reminderInput.value = "";
    reminderInput.focus();
});

// Función para eliminar la última tarjeta
btnRemove.addEventListener('click', () => {
    const lastCard = cardsContainer.lastElementChild;
    if (lastCard) {
        lastCard.remove();
    } else {
        alert("No hay recordatorios para eliminar.");
    }
});

// Permitir agregar con la tecla Enter
reminderInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnAdd.click();
    }
});


/**
 * 
 * 
 * Zona de APIs, fetch del clima
 * 
 * 
 */

// Fetch del clima
fetch('https://api.open-meteo.com/v1/forecast?latitude=5.0668&longitude=-75.50684&current_weather=true')
    .then(res => res.json())
    .then(data => {
        const weather = data.current_weather;
        
        // Actualizar elementos con los datos del clima
        document.getElementById('temperature').innerText = weather.temperature;
        document.getElementById('windspeed').innerText = weather.windspeed;
        document.getElementById('winddirection').innerText = weather.winddirection;
        
        // Mostrar datos y ocultar loader
        document.getElementById('loading-weather').classList.add('d-none');
        document.getElementById('weather-data').classList.remove('d-none');
    })
    .catch(error => {
        document.getElementById('weather-container').innerHTML = `<div class="alert alert-danger">Error al cargar el clima.</div>`;
        console.error("Error fetching weather:", error);
    });