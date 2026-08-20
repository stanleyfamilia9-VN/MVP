// Obtener los libros guardados anteriormente
let libros = JSON.parse(localStorage.getItem("libros")) || [];

// Elementos HTML
const formulario = document.getElementById("formLibro");
const titulo = document.getElementById("titulo");
const autor = document.getElementById("autor");
const estado = document.getElementById("estado");
const listaLibros = document.getElementById("listaLibros");
const buscador = document.getElementById("buscador");
const mensajeVacio = document.getElementById("mensajeVacio");

// Agregar libro
formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nuevoLibro = {
        id: Date.now(),
        titulo: titulo.value,
        autor: autor.value,
        estado: estado.value
    };

    libros.push(nuevoLibro);

    guardarLibros();

    formulario.reset();

    mostrarLibros();
});


// Guardar libros en el navegador
function guardarLibros() {

    localStorage.setItem("libros", JSON.stringify(libros));

}


// Mostrar los libros
function mostrarLibros(lista = libros) {

    listaLibros.innerHTML = "";

    if (lista.length === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";
    }

    lista.forEach(function(libro, indice) {

        const fila = document.createElement("tr");

        let claseEstado = "";

        if (libro.estado === "Disponible") {
            claseEstado = "estado-disponible";
        } else {
            claseEstado = "estado-prestado";
        }

        let botonEstado = "";

        if (libro.estado === "Disponible") {
            botonEstado = `
                <button class="btn-prestar" onclick="cambiarEstado(${libro.id})">
                    Prestar
                </button>
            `;
        } else {
            botonEstado = `
                <button class="btn-devolver" onclick="cambiarEstado(${libro.id})">
                    Devolver
                </button>
            `;
        }

        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${libro.titulo}</td>
            <td>${libro.autor}</td>
            <td class="${claseEstado}">
                ${libro.estado}
            </td>
            <td>
                ${botonEstado}
                <button class="btn-eliminar" onclick="eliminarLibro(${libro.id})">
                    Eliminar
                </button>
            </td>
        `;

        listaLibros.appendChild(fila);
    });

    actualizarEstadisticas();
}


// Cambiar entre Disponible y Prestado
function cambiarEstado(id) {

    const libro = libros.find(function(libro) {
        return libro.id === id;
    });

    if (libro.estado === "Disponible") {
        libro.estado = "Prestado";
    } else {
        libro.estado = "Disponible";
    }

    guardarLibros();
    mostrarLibros();
}


// Eliminar libro
function eliminarLibro(id) {

    const confirmar = confirm("¿Seguro que deseas eliminar este libro?");

    if (confirmar) {

        libros = libros.filter(function(libro) {
            return libro.id !== id;
        });

        guardarLibros();
        mostrarLibros();
    }
}


// Buscar libro
buscador.addEventListener("input", function() {

    const texto = buscador.value.toLowerCase();

    const librosFiltrados = libros.filter(function(libro) {

        return (
            libro.titulo.toLowerCase().includes(texto) ||
            libro.autor.toLowerCase().includes(texto)
        );

    });

    mostrarLibros(librosFiltrados);

});


// Actualizar estadísticas
function actualizarEstadisticas() {

    const total = libros.length;

    const disponibles = libros.filter(function(libro) {
        return libro.estado === "Disponible";
    }).length;

    const prestados = libros.filter(function(libro) {
        return libro.estado === "Prestado";
    }).length;

    document.getElementById("totalLibros").textContent = total;
    document.getElementById("totalDisponibles").textContent = disponibles;
    document.getElementById("totalPrestados").textContent = prestados;
}


// Mostrar libros al abrir la página
mostrarLibros();
