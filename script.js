const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const buttons = document.getElementById("buttons");

let estado = "inicio";
let datosUsuario = {};

window.onload = () => {
    botMessage("Hola 👋 Soy el asistente virtual de TechNova Store.");
    botMessage("Estoy aquí para ayudarte con pedidos, envíos, devoluciones y proyectos.");
    mostrarMenu();
};

input.addEventListener("keydown", e => {
    if (e.key === "Enter" && input.value.trim() !== "") {
        userMessage(input.value);
        procesarMensaje(input.value.toLowerCase());
        input.value = "";
    }
});

function userMessage(text) {
    const div = document.createElement("div");
    div.className = "user";
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function botMessage(text) {
    const div = document.createElement("div");
    div.className = "bot";
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function mostrarMenu() {
    estado = "menu";
    buttons.innerHTML = `
        <button onclick="seleccionar('pedido')">📦 Pedido</button>
        <button onclick="seleccionar('envio')">🚚 Envío</button>
        <button onclick="seleccionar('devolucion')">↩️ Devolución</button>
        <button onclick="seleccionar('proyecto')">🏗️ Proyecto</button>
        <button onclick="seleccionar('agente')">👤 Agente</button>
    `;
}

function seleccionar(opcion) {
    buttons.innerHTML = "";
    estado = opcion;

    if (opcion === "pedido") {
        botMessage("Por favor, introduce tu número de pedido (solo números).");
    }

    if (opcion === "envio") {
        respuestaAleatoria([
            "Los envíos tardan entre 24 y 48 horas.",
            "Trabajamos con empresas de transporte certificadas.",
            "El coste de envío es gratuito a partir de 50€."
        ]);
        mostrarMenu();
    }

    if (opcion === "devolucion") {
        respuestaAleatoria([
            "Las devoluciones se aceptan en un plazo de 14 días.",
            "El producto debe estar en perfecto estado.",
            "Puedes iniciar la devolución desde tu cuenta."
        ]);
        mostrarMenu();
    }

    if (opcion === "proyecto") {
        botMessage("¿Qué tipo de proyecto deseas realizar?");
        botMessage("Por ejemplo: vivienda, nave industrial, reforma…");
    }

    if (opcion === "agente") {
        botMessage("He enviado tu consulta a un agente humano 👤");
    }
}

function procesarMensaje(text) {

    // Pedido
    if (estado === "pedido") {
        if (/^\d{5,}$/.test(text)) {
            datosUsuario.pedido = text;
            botMessage(`Gracias. El pedido ${text} está EN PREPARACIÓN 📦`);
            mostrarMenu();
        } else {
            botMessage("El número de pedido no es válido. Inténtalo de nuevo.");
        }
    }

    // Proyecto
    else if (estado === "proyecto") {
        datosUsuario.proyecto = text;
        botMessage("Perfecto 👍 ¿Cuál es el tamaño aproximado del proyecto?");
        estado = "proyecto_tamano";
    }

    else if (estado === "proyecto_tamano") {
        datosUsuario.tamano = text;
        botMessage("Gracias. Un técnico se pondrá en contacto contigo para elaborar el presupuesto.");
        mostrarMenu();
    }

    
    else {
        detectarIntencion(text);
    }
}

function detectarIntencion(text) {
    if (text.includes("pedido")) {
        seleccionar("pedido");
    }
    else if (text.includes("envio")) {
        seleccionar("envio");
    }
    else if (text.includes("devolucion")) {
        seleccionar("devolucion");
    }
    else if (text.includes("proyecto") || text.includes("presupuesto")) {
        seleccionar("proyecto");
    }
    else {
        botMessage("No he entendido tu consulta 🤔. Puedes usar el menú.");
        mostrarMenu();
    }
}

function respuestaAleatoria(respuestas) {
    const r = respuestas[Math.floor(Math.random() * respuestas.length)];
    botMessage(r);
}
