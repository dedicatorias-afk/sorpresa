const bienvenida = document.getElementById("bienvenida");
const calendario = document.getElementById("calendario");
const seccionSorpresa = document.getElementById("sorpresa");
const diasContenedor = document.getElementById("dias");
const contenido = document.getElementById("contenido-sorpresa");

const botonComenzar = document.getElementById("comenzar");
const botonVolver = document.getElementById("volver");

// MODO DE PRUEBA
const parametros = new URLSearchParams(window.location.search);
const modoPrueba = parametros.get("modo") === "prueba";

// FECHAS DEL CALENDARIO
function diaActual() {
  const ahora = new Date();
  const inicio = new Date(2026, 11, 1);
  const final = new Date(2026, 11, 31, 23, 59, 59);

  if (ahora < inicio) return 0;
  if (ahora > final) return 31;

  return ahora.getDate();
}

function estaDesbloqueado(numero) {
  return modoPrueba || numero <= diaActual();
}

// MOSTRAR CALENDARIO
function mostrarCalendario() {
  bienvenida.classList.add("oculto");
  seccionSorpresa.classList.add("oculto");
  calendario.classList.remove("oculto");

  detenerMusica();
  reproducirMusica();

  crearDias();
}

// CREAR LOS 31 DÍAS
function crearDias() {
  diasContenedor.innerHTML = "";

  sorpresas.forEach((sorpresa, indice) => {
    const numero = indice + 1;
    const desbloqueado = estaDesbloqueado(numero);

    const boton = document.createElement("button");
    boton.className = "dia";

    if (sorpresa.especial) {
      boton.classList.add("especial");
    }

    boton.disabled = !desbloqueado;

    boton.innerHTML = `
      <span class="numero">${numero}</span>
      <span class="icono">
        ${desbloqueado ? sorpresa.icono : "🔒"}
      </span>
      <span>
        ${desbloqueado ? "Descubrir" : "Próximamente"}
      </span>
    `;

    if (desbloqueado) {
      boton.addEventListener("click", () => {
        abrirSorpresa(numero);
      });
    }

    diasContenedor.appendChild(boton);
  });
}

// TIPO DE ANIMACIÓN PARA CADA SORPRESA
function tipoDeAnimacion(numero, sorpresa) {
  if (sorpresa.tipo) return sorpresa.tipo;

  const animaciones = {
    1: "musica",
    2: "flores",
    3: "musica",
    4: "perfume",
    5: "foto",
    6: "sobre",
    7: "caja",

    8: "foto",
    9: "sobre",
    10: "foto",
    11: "musica",
    12: "flores",
    13: "foto",
    14: "sobre",

    15: "perfume",
    16: "flores",
    17: "musica",
    18: "sobre",
    19: "flores",
    20: "sobre",
    21: "caja",

    22: "foto",
    23: "musica",
    24: "sobre",
    26: "caja",
    27: "sobre",
    28: "caja",

    29: "sobre",
    30: "foto",
    31: "foto"
  };

  return animaciones[numero] || "sobre";
}

// CREAR LAS ESCENAS ANIMADAS
function escenaAnimada(tipo) {

  // PERFUME
  if (tipo === "perfume") {
    return `
      <div class="escena-perfume" id="escenaPerfume">

        <span class="particula">✦</span>
        <span class="particula">✧</span>
        <span class="particula">✦</span>
        <span class="particula">❀</span>

        <div class="fragancia">
          <div class="perfume-tapa"></div>
          <div class="perfume-cuello"></div>

          <div class="perfume-frasco">
            <div class="perfume-liquido"></div>
            <div class="perfume-etiqueta">
              Esencia de amor
            </div>
          </div>
        </div>

        <p class="frase">
          Una esencia creada para ti...
        </p>

      </div>
    `;
  }

  // CAJITA
  if (tipo === "caja") {
    return `
      <div class="escena-caja" id="objetoAnimado">
        🎁
      </div>

      <p class="frase">
        Hay algo especial esperando por ti...
      </p>
    `;
  }

  // FLORES
  if (tipo === "flores") {
    return `
      <div class="jardin-animado" id="objetoAnimado">
        <span>🌹</span>
        <span>🌷</span>
        <span>🌸</span>
      </div>

      <p class="frase">
        Un pequeño jardín lleno de cariño...
      </p>
    `;
  }

  // MÚSICA
  if (tipo === "musica") {
    return `
      <div class="escena-sobre" id="objetoAnimado">
        🎼
      </div>

      <p class="frase">
        Hay melodías que guardan sentimientos...
      </p>
    `;
  }

  // FOTOGRAFÍAS
  if (tipo === "foto") {
    return `
      <div class="escena-sobre" id="objetoAnimado">
        📷
      </div>

      <p class="frase">
        Un recuerdo merece ser descubierto...
      </p>
    `;
  }

  // CARTAS Y MENSAJES
  return `
    <div class="escena-sobre" id="objetoAnimado">
      💌
    </div>

    <p class="frase">
      Hay unas palabras esperando por ti...
    </p>
  `;
}

// ABRIR UNA SORPRESA
function abrirSorpresa(numero) {
  if (!estaDesbloqueado(numero)) return;

  const sorpresa = sorpresas[numero - 1];

  calendario.classList.add("oculto");
  seccionSorpresa.classList.remove("oculto");

  // EL DÍA 25 TIENE SU PROPIA EXPERIENCIA
  if (sorpresa.especial) {
    mostrarCumpleanos();
    return;
  }

  detenerMusica();
  reproducirMusica();

  const tipo = tipoDeAnimacion(numero, sorpresa);

  // FOTOGRAFÍA, SI LA SORPRESA TIENE UNA
  const imagen = sorpresa.foto
    ? `
      <div class="marco-recuerdo revelacion" id="marcoRecuerdo">

        <img
          src="${sorpresa.foto}"
          alt="Recuerdo familiar"
          onerror="this.parentElement.style.display='none'"
        >

        <div class="texto-marco">
          Un recuerdo para guardar en el corazón
        </div>

      </div>
    `
    : "";

  contenido.innerHTML = `
    <article class="tarjeta-sorpresa escena-sorpresa">

      <p class="subtitulo">
        DÍA ${numero} · UNA MELODÍA LLAMADA VIRLIS
      </p>

      ${escenaAnimada(tipo)}

      <button
        class="boton-revelar"
        id="botonRevelar"
        type="button"
      >
        Descubrir mi sorpresa ✨
      </button>

      <div class="revelacion" id="revelacion">

        <h2>${sorpresa.titulo}</h2>

        ${imagen}

        <p>${sorpresa.mensaje}</p>

        <span class="ornamento">✦ ❀ ✦</span>

      </div>

    </article>
  `;

  document
    .getElementById("botonRevelar")
    .addEventListener("click", revelarSorpresa);
}

// REVELAR LA SORPRESA
function revelarSorpresa() {
  const boton = document.getElementById("botonRevelar");
  const revelacion = document.getElementById("revelacion");
  const perfume = document.getElementById("escenaPerfume");
  const objeto = document.getElementById("objetoAnimado");

  if (!boton || !revelacion) return;

  boton.disabled = true;
  boton.textContent = "Una sorpresa para ti...";

  // ACTIVAR ANIMACIÓN DEL PERFUME
  if (perfume) {
    perfume.classList.add("activo");
  }

  // ACTIVAR ANIMACIONES DE LOS DEMÁS OBJETOS
  if (objeto) {
    if (objeto.classList.contains("jardin-animado")) {
      objeto.classList.add("florecido");
    } else {
      objeto.classList.add("abierto");
    }
  }

  // MOSTRAR EL CONTENIDO
  setTimeout(() => {
    revelacion.classList.add("visible");
    boton.classList.add("oculto");
  }, 1100);
}

// ==========================================
// CUMPLEAÑOS ESPECIAL - 25 DE DICIEMBRE
// ==========================================

function mostrarCumpleanos() {
  detenerMusica();
  reproducirMusica("cumpleaños");

  contenido.innerHTML = `
    <article class="tarjeta-sorpresa cumpleanos">

      <div class="decoracion-cumple">
        ✦ ❀ ✦
      </div>

      <p class="subtitulo">
        25 DE DICIEMBRE DE 2026
      </p>

      <h2>Feliz cumpleaños, Virlis</h2>

      <p class="introduccion-cumple">
        Hoy es un día muy especial.
        Preparé algo que viene directamente de mi corazón.
      </p>

      <div class="sobre-animado" id="sobreAnimado">

        <div class="sobre-figura">💌</div>

        <p>
          Para mi mami, con todo mi amor
        </p>

        <button id="abrirCarta" type="button">
          Abrir mi carta
        </button>

      </div>

      <section class="papel-carta oculto" id="papelCarta">

        <div class="adorno-carta">❀</div>

        <p class="encabezado-carta">
          Para mi mami, Virlis
        </p>

        <div class="texto-carta" id="textoCarta"></div>

        <p class="firma-carta">
          Con todo mi amor,<br>
          tu hija ❤️
        </p>

      </section>

      <div class="final-cumple oculto" id="finalCumple">

        <div class="decoracion-cumple">
          🌹 🎂 🌹
        </div>

        <h2>¡Feliz cumpleaños, mami!</h2>

        <p>
          Nunca olvides cuánto te amo.
          Hoy y siempre deseo que la vida te regale
          muchísimos motivos para sonreír.
        </p>

        <span>✦ ❀ ✦</span>

      </div>

    </article>
  `;

  document
    .getElementById("abrirCarta")
    .addEventListener("click", iniciarCarta);
}

// ABRIR LA CARTA
function iniciarCarta() {
  const sobre = document.getElementById("sobreAnimado");
  const papel = document.getElementById("papelCarta");
  const texto = document.getElementById("textoCarta");

  sobre.classList.add("sobre-abierto");

  setTimeout(() => {
    sobre.classList.add("oculto");
    papel.classList.remove("oculto");

    escribirCarta(texto);
  }, 900);
}

// ESCRIBIR LA CARTA POCO A POCO
function escribirCarta(elemento) {
  const carta = `Mi mami, si supieras lo mucho que te quiero...

A pesar de las peleas, los regaños y de que a veces no te haga caso, quiero que sepas que, por encima de todo eso, te amo con todo mi corazón.

Gracias por darme la vida, por estar presente en los momentos especiales y por acompañarme incluso cuando no podías hacerlo físicamente. Aunque no haya pasado la mayor parte de mi vida contigo, siempre voy a agradecerte que, de una u otra manera, hayas estado presente.

Te amo, mami. En serio, no me alcanzan las palabras para explicarte cuánto te quiero. Siento que todo lo que te escribo es muy poquito comparado con todo lo que llevo dentro.

Aunque hoy no pueda estar físicamente a tu lado, quiero desearte lo mejor de este mundo. Me encantaría poder volver a pasar tu cumpleaños contigo, abrazarte y compartir ese día tan especial.

Madre, tú sabes que a veces no sé cómo expresar mi cariño. Quizás no siempre lo demuestro, quizás a veces mis acciones no lo reflejan y quizás parezca que no me importa, pero quiero que nunca dudes de algo: te quiero muchísimo, mami.

Perdóname por las veces en las que no he sido la hija que esperabas, por mis errores, mis desobediencias y por esos momentos en los que quizás te he hecho sentir mal. Quiero que sepas que tengo muchas ganas de crecer, aprender y convertirme en una persona de la que te sientas orgullosa.

Te prometo que voy a esforzarme por cumplir mis sueños y por construir un futuro bonito, en el que algún día pueda darte muchas de las cosas que mereces.

Y si en estos momentos esperabas algo más grande o diferente, quiero que sepas que hice todo lo posible para prepararte este pequeño detalle. Quizás no sea mucho, pero está hecho con todo el cariño que siento por ti. No quiero que pienses que por ser algo sencillo significa que te quiero poquito, porque es todo lo contrario.

Te amo, mami. Nunca, nunca olvides eso.

Feliz cumpleaños, madre. Deseo de todo corazón que tengas un día hermoso, que la vida te regale muchísimas razones para sonreír y que nunca te falten motivos para ser feliz.`;

  let posicion = 0;
  const velocidad = 28;

  elemento.textContent = "";

  const intervalo = setInterval(() => {
    elemento.textContent += carta.charAt(posicion);
    posicion++;

    if (posicion >= carta.length) {
      clearInterval(intervalo);

      setTimeout(() => {
        document
          .getElementById("finalCumple")
          .classList.remove("oculto");
      }, 1000);
    }
  }, velocidad);
}

// BOTONES PRINCIPALES
botonComenzar.addEventListener("click", mostrarCalendario);
botonVolver.addEventListener("click", mostrarCalendario);