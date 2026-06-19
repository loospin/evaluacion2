// Arreglo global obligatorio
var solicitudes = [];

// Función para Registrar Solicitud
function registrar() {
    // Captura de datos en variables simples
    var nombre = document.getElementById("nombre").value;
    var correo = document.getElementById("correo").value;
    var area = document.getElementById("area").value;
    var tipo = document.getElementById("tipoSolicitud").value;
    var descripcion = document.getElementById("descripcion").value;
    
    var feedback = document.getElementById("mensajeFeedback");

    // Validación condicional simple (if-else)
    if (nombre == "" || correo == "" || area == "" || tipo == "" || descripcion == "") {
        feedback.style.color = "red";
        feedback.innerHTML = "Error: Ningún campo puede quedar vacío.";
        return;
    }

    if (!correo.includes("@")) {
        feedback.style.color = "red";
        feedback.innerHTML = "Error: El correo debe contener el símbolo '@'.";
        return;
    }

    // Crear objeto de la solicitud
    var nuevaSolicitud = {
        nombre: nombre,
        correo: correo,
        area: area,
        tipo: tipo,
        descripcion: descripcion
    };

    // Guardar en el arreglo con push
    solicitudes.push(nuevaSolicitud);

    // Mensaje de éxito
    feedback.style.color = "green";
    feedback.innerHTML = "Solicitud registrada exitosamente.";

    // Actualizar la interfaz
    actualizarTabla();
    limpiarCampos();
}

// Función para limpiar campos visuales
function limpiar() {
    limpiarCampos();
    document.getElementById("mensajeFeedback").innerHTML = "";
}

function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("area").value = "";
    document.getElementById("tipoSolicitud").value = "";
    document.getElementById("descripcion").value = "";
}

// Actualizar tabla con un ciclo tradicional o forEach básico
function actualizarTabla() {
    var tbody = document.getElementById("tbodySolicitudes");
    tbody.innerHTML = ""; // Limpiar tabla antigua

    // Recorrer el arreglo
    for (var i = 0; i < solicitudes.length; i++) {
        var solicitud = solicitudes[i];
        
        // Crear fila manualmente
        var fila = "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + solicitud.nombre + "</td>" +
            "<td>" + solicitud.area + "</td>" +
            "<td>" + solicitud.tipo + "</td>" +
            "<td>" + solicitud.descripcion + "</td>" +
            "</tr>";
            
        tbody.innerHTML += fila;
    }

    // Actualizar el contador total
    document.getElementById("totalCount").innerText = solicitudes.length;
}
