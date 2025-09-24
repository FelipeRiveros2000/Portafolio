// Array donde se guardarán los nombres
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    // Validar que no esté vacío
    if (nombre === "") {
        alert("⚠️ Por favor, inserte un nombre.");
        return;
    }

    // Validar que solo tenga letras y espacios
    let regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!regex.test(nombre)) {
        alert("⚠️ El nombre solo puede contener letras y espacios.");
        return;
    }

    // Validar que no exista ya en la lista (ignora mayúsculas/minúsculas)
    if (amigos.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        alert("⚠️ Este nombre ya fue ingresado.");
        return;
    }

    // Agregar al array
    amigos.push(nombre);

    // Actualizar la lista visual
    mostrarLista();

    // Limpiar el campo
    input.value = "";
}

// Mostrar la lista en pantalla
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(function(nombre) {
        let li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("⚠️ No hay amigos disponibles para sortear.");
        return;
    }

    // Generar índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostrar resultado
    document.getElementById("resultado").innerHTML = 
        "🎉 El amigo secreto es: <b>" + amigoSorteado + "</b>";
}
