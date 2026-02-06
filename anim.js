// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Dani, desde que llegaste a mi vida todo tiene un poco más de luz", time: 15 },
  { text: "Eres, sin duda, la mejor persona que he conocido en el mundo", time: 23 },
  { text: "Tienes una fuerza increíble y una manera única de enfrentar la vida.", time: 31 },
  { text: "Y aun con tus imperfecciones, eres perfecta para mí.", time: 39 },
  { text: "Porque son esas pequeñas cosas las que te hacen real, especial y maravillosa.", time: 47 },
  { text: "Admiro lo trabajadora que eres y el esfuerzo que pones en todo lo que quieres lograr.", time: 55 },
  { text: "Eres inteligente, tolerante y tienes un corazón enorme.", time: 63 },
  { text: "Gracias por estar conmigo y ayudarme en mis momentos difíciles.", time: 71 },
  { text: "Tu apoyo ha significado más de lo que puedo explicar con palabras.", time: 79 },
  { text: "Quiero que sepas que siempre voy a estar contigo.", time: 87 },
  { text: "En los días buenos, para sonreír contigo…", time: 95 },
  { text: "Y en los días difíciles, para acompañarte y seguir adelante juntos.", time: 103 },
  { text: "Porque tu felicidad también se volvió importante para mí.", time: 111 },
  { text: "Gracias por existir, Dani.", time: 119 },
  { text: "Estas flores son solo un pequeño reflejo de lo especial que eres.", time: 127 },
  { text: "Y de lo agradecido que estoy por tenerte en mi vida.", time: 135 },
  { text: "Con cariño, hoy y siempre.", time: 143 },
];


// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);