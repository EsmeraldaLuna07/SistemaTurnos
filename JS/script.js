//1. Variables y Arreglo Global
//Intentamos recuperar la lista del LocalStorage al inicar
//Si no hay nada, inicializamos con un arreglo vacío
let fila = JSON.parse(localStorage.getItem("turnos")) || [];

//2. Selección de elementos
const inputNombre = document.getElementById('nombre');
const btnAnotar = document.getElementById('btnAnotar');
const btnAtender = document.getElementById('btnAtender');
const btnReset = document.getElementById('btnReset');
const btnPausa = document.getElementById('btnPausa');
const visor = document.querySelector('#visor');
const panelEntrada = document.getElementById('panel-entrada');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');

//Función anotar
function actualizarLista() {
    //Primero borramos el contenido previo de ul
    lista.innerHTML = '';
    //Recorremos el arreglo para crear los nuevos elementos li
    fila.forEach(nombre => {
        const li = document.createElement('li'); //Crear un nodo li
        li.textContent = nombre; //Asiganr texto
        lista.appendChild(li); //Insertar una lista visual
    });
    //Guardar en localStorage
    //Convertimos el arreglo a texto (JSON) y lo guardamos bajo "turnos"
    localStorage.setItem("turnos", JSON.stringify(fila));
    // Actualizar contador de turnos pendientes
    contador.textContent = `Turnos pendientes: ${fila.length}`;
}

function anotarCliente() {
    const nombre = inputNombre.value.trim();
    if (nombre === '') return;
    if (fila.includes(nombre)) {
        alert('El nombre ya existe en la lista.');
        return;
    }

    fila.push(nombre);
    inputNombre.value = '';
    inputNombre.focus();
    actualizarLista();
}
btnAnotar.addEventListener('click', anotarCliente);

inputNombre.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        anotarCliente();
    }
});

// Si prefieres usar una arrow function en lugar de function:
// inputNombre.addEventListener('keydown', (event) => {
//     if (event.key === 'Enter') {
//         btnAnotar.click();
//     }
// });

function atenderCliente() {
    if (fila.length === 0) return;

    const nombreAtendido = fila.shift();
    visor.textContent = nombreAtendido;
    actualizarLista();
}
btnAtender.addEventListener('click', atenderCliente);

function reiniciarSistema() {
    if (confirm('¿Está seguro de reiniciar el sistema?')) {
        //Antes de recargar la página, vaciamos el depósito
        localStorage.removeItem("turnos");
        location.reload();
    }
}
btnReset.addEventListener('click', reiniciarSistema);

function togglePausa() {
    panelEntrada.classList.toggle('pausado');
    if (panelEntrada.classList.contains('pausado')) {
        btnPausa.textContent = 'Reanudar Entrada';
    } else {
        btnPausa.textContent = 'Pausar Entrada';
    }
}
btnPausa.addEventListener('click', togglePausa);

// Inicializar la lista y el visor con el estado correcto
actualizarLista();
visor.textContent = visor.textContent || '---';
