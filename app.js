// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Crear un array para almacenar los nombres
let amigos = [];

// Implementa una función para agregar amigos
function agregarAmigo() {

    // Capturar el valor del campo de entrada
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    // Validar la entrada
    if (nombre === "") {
        alert("Por favor escribe un nombre válido.");
        return;
    }

    // Actualizar el array de amigos
    amigos.push(nombre);

    // Actualizar lista en pantalla
    actualizarLista();

    // Limpiar el campo de entrada
    input.value = "";
}

// Implementa una función para actualizar la lista de amigos
function actualizarLista() {

    // Obtener el elemento de la lista
    const lista = document.getElementById("listaAmigos");

    // Limpiar la lista existente
    lista.innerHTML = "";

    // Iterar sobre el arreglo
    amigos.forEach((amigo, index) => {

        // Agregar elementos a la lista
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {

    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert("La lista está vacía. Agrega amigos antes de sortear.");
        return;
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>El amigo secreto sorteado es: <strong>${amigoSorteado}</strong></li>`;
}
