// CATÁLOGO
const catalogo = document.getElementById("catalogo");

for (let i = 1; i <= 20; i++) {
  catalogo.innerHTML += `
  <div class="col-md-3 mb-4">
    <div class="card">
      <img src="img/${i}.jpg" class="card-img-top">
      <div class="card-body text-center">
        <h5>Peluche Piolín ${i}</h5>
        <p>Suave, tierno y perfecto para regalar 💛</p>
        <p><b>$${10 + i}</b></p>
      </div>
    </div>
  </div>`;
}

// CHATBOT
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");

function responder(mensaje) {
  mensaje = mensaje.toLowerCase();

  if (mensaje.includes("hola")) return "Holiii 💛✨ bienvenida al Mundo Piolín 🧸";
  if (mensaje.includes("precio")) return "Nuestros precios van desde $11 hasta $30 💰";
  if (mensaje.includes("envio")) return "Hacemos envíos a todo el Ecuador 🚚";
  if (mensaje.includes("recomi")) return "Te recomiendo Piolín clásico o dormilón 💛";
  if (mensaje.includes("local")) return "Estamos en San José de Monjas, local 3 📍";
  if (mensaje.includes("contacto")) return "Llámanos al 0997773386 📞";

  return "💛 Gracias por escribirnos 🧸✨ Tenemos peluches hermosos, precios accesibles y envíos rápidos. ¿Qué te gustaría saber?";
}

chatInput.addEventListener("keypress", function(e){
  if(e.key === "Enter" && chatInput.value !== ""){
    let msg = chatInput.value;
    chatBody.innerHTML += `<div><b>Tú:</b> ${msg}</div>`;
    chatBody.innerHTML += `<div><b>Piolín IA:</b> ${responder(msg)}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
    chatInput.value = "";
  }
});
