const reproductor = document.getElementById("reproductor");

const canciones = {
  general: "assets/music/melodia-principal.mp3",
  cumpleaños: "assets/music/melodia-cumpleanos.mp3"
};

function reproducirMusica(tipo = "general") {
  const archivo = canciones[tipo];

  if (!archivo) return;

  reproductor.src = archivo;
  reproductor.volume = 0.35;

  reproductor.play().catch(() => {
    console.log("La música comenzará cuando se permita la reproducción.");
  });
}

function detenerMusica() {
  reproductor.pause();
}