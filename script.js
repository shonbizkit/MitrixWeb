function toggleMatrixMode() {
    // Alterna la clase en el body
    document.body.classList.toggle('fire-mode');
    
    // Opcional: Cambiar el texto del botón
    const btn = document.querySelector('.toggle-btn');
    if (document.body.classList.contains('fire-mode')) {
        btn.innerText = "Protocolo: FUEGO";
    } else {
        btn.innerText = "Protocolo: GREEN";
    }
}

function sendComment() {
    const commentBox = document.getElementById('user-comment');
    const message = commentBox.value;

    if (message.trim() === "") {
        alert("ERROR: EL MENSAJE ESTÁ VACÍO. ESCRIBE ALGO.");
        return;
    }

    // Simulando envío
    console.log("Enviando mensaje cifrado: " + message);
    
    // Feedback visual para el usuario
    commentBox.value = ""; // Limpiar el cuadro
    alert("MENSAJE ENVIADO A ZION CON ÉXITO.");
}

/*cambio de color*/

function toggleMatrixMode() {
    // Alterna la clase en el body
    document.body.classList.toggle('fire-mode');
    
    // Opcional: Cambiar el texto del botón
    const btn = document.querySelector('.toggle-btn');
    if (document.body.classList.contains('fire-mode')) {
        btn.innerText = "Protocolo: FUEGO";
    } else {
        btn.innerText = "Protocolo: GREEN";
    }
}

/* dejar un mensaje*/

function sendComment() {
    const commentBox = document.getElementById('user-comment');
    const message = commentBox.value;

    if (message.trim() === "") {
        alert("ERROR: EL BUFFER ESTÁ VACÍO. ESCRIBE ALGO.");
        return;
    }

    // Simulando envío
    console.log("Enviando mensaje cifrado: " + message);
    
    // Feedback visual para el usuario
    commentBox.value = ""; // Limpiar el cuadro
    alert("MENSAJE ENVIADO A ZION CON ÉXITO.");
}