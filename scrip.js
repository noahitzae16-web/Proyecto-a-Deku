const texto =
"Hola ma petite barbe a papa💖\n\n" +
"No soy muy bueno con las palabras en concreto,\n" +
"pero quería demostarte que te quiero bastante, y que de cierta forma eres especial para mi ¿lo sabes? realmente espero que lo tengas en cuenta.\n\n" +
"Este pequeño detalle es solo una forma\n" +
"de decirlo sin decirlo, de demostarlo sin demostrarlo, en fin con cariño de parte de tu pequeño no tan pequeño✨";

let i = 0;

function mostrarMensaje() {
  const mensaje = document.getElementById("mensaje");
  const botonSorpresa = document.getElementById("sorpresaBtn");

  mensaje.innerHTML = "";
  botonSorpresa.style.display = "none";
  i = 0;

  const intervalo = setInterval(() => {
    mensaje.innerHTML += texto[i] === "\n" ? "<br>" : texto[i];
    i++;

    if (i >= texto.length) {
      clearInterval(intervalo);
      botonSorpresa.style.display = "inline-block";
    }
  }, 50);
}

function mostrarSorpresa() {
  const final = document.getElementById("final");
  const botonSorpresa = document.getElementById("sorpresaBtn");
  const estrellas = document.querySelector(".estrellas");

  botonSorpresa.style.display = "none";
  final.innerHTML = ""; // aseguramos que esté vacío

  // 🌸 PRIMERA SORPRESA: corazones
  for (let i = 0; i < 25; i++) {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = 3 + Math.random() * 3 + "s";
    corazon.style.fontSize = 20 + Math.random() * 30 + "px";

    corazon.innerHTML = "💖";
    estrellas.appendChild(corazon);

    setTimeout(() => corazon.remove(), 6000);
  }

  // 💌 SEGUNDA SORPRESA: texto (después)
  setTimeout(() => {
    final.innerHTML =
      "<h2>💝 ¿Ma petite? 💝</h2>" +
      "<p>Gracias por llegar hasta aquí 💖<br>" +
      "Este detalle es solo para ti (es decir los corazones ¿va?) ✨</p>";
  }, 4000); // 4 segundos después

  document.getElementById("cerrarBtn").style.display = "inline-block";

}

function reiniciarCarta() {
  const mensaje = document.getElementById("mensaje");
  const final = document.getElementById("final");
  const botonSorpresa = document.getElementById("sorpresaBtn");
  const botonCerrar = document.getElementById("cerrarBtn");
  const estrellas = document.querySelector(".estrellas");

  // Limpiar textos
  mensaje.innerHTML = "";
  final.innerHTML = "";

  // Quitar corazones
  estrellas.innerHTML = "";

  // Ocultar botones
  botonSorpresa.style.display = "none";
  botonCerrar.style.display = "none";

  // Reiniciar índice
  i = 0;
}

