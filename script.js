
var solicitudes = [];

function registrar() {
    var nombre = document.getElementById("nombre").value;
    var correo = document.getElementById("correo").value;
    var area = document.getElementById("area").value;
    var tipo = document.getElementById("tipoSolicitud").value;
    var descripcion = document.getElementById("descripcion").value;
    var feedback = document.getElementById("mensajeFeedback");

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

    var nuevaSolicitud = {
        nombre: nombre,
        correo: correo,
        area: area,
        tipo: tipo,
        descripcion: descripcion
    };

    solicitudes.push(nuevaSolicitud);

    feedback.style.color = "green";
    feedback.innerHTML = "Solicitud registrada exitosamente.";

    actualizarTabla();
    limpiarCampos();
}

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

function actualizarTabla() {
    var tbody = document.getElementById("tbodySolicitudes");
    tbody.innerHTML = ""; // Limpiar tabla antigua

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

    document.getElementById("totalCount").innerText = solicitudes.length;
}
