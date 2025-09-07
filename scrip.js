  const messages = [
  "Eres mi todo 💕",
  "Siempre en mi corazón ❤️",
  "Mi persona favorita 🌸",
  "Tu sonrisa ilumina mi mundo ✨",
  "Gracias por existir 💜",
  "Eres mi razón de ser 💘",
  "Cada día contigo es un regalo 🎁",
  "Eres mi lugar feliz 🌈",
  "Te pienso a cada momento 🌹",
   "Eres mi sonrisa favorita 💖",
    "Contigo todo es más bonito 🌸",
    "Eres a quien mas aprecio 💖",
    "Tu risa es mi canción preferida ",
    "Te quiero hoy, mañana y siempre 💕",
    "Cada día es un regalo por que esta tu 🎁",
    "Me haces feliz con solo existir ✨",
    "Tu voz es mi sonido favorito :)",
    "Eres mi mejor pensamiento al despertar ☀️",
    "Gracias por ser mi compañera y amiga 🤍",
      "Eres la mejor parte de mis días 🌞",
  "Tus mensajitos me hace más fuerte 💪",
  "Si pudiera elegir, te elegiría mil veces 💕",
  "Me encanta cuando sonríes, iluminas todo ✨",
  "Eres mi pedacito de cielo en la tierra 💖",
  "Desde que llegaste, todo tiene más sentido 🌹",
    "Eres mi inspiración diaria 🌟",
  "Gracias por existir 🌷",
  "Eres mi principio y mi destino ❤️",  
  "Mi lugar favorito siempre será a tu lado ",
  "Tu eres mi energía infinita 🔋",
  "Eres la razón de mis sonrisas más sinceras 😊",
  "Me haces creer en lo mágico de la vida ✨",
  "eres lo más bonito que me ha pasado 💞",
    "Contigo, cada momento es especial 🌟",
    "Eres mi sueño hecho realidad 💭",
    "Tu amor es mi mayor tesoro 💎",
    "Eres mi alegría constante 😊",
    "Gracias por ser mi compañera de vida 🤍",
    "Eres un pedacito de luz  🌟",
    "Siempre me encanta escucharte 🛡️",
    "Eres mi mejor amiga  💕",
    "Eres la mejor 🌈",
    "Eres mi persona favorita  💖",
     "Eres mi sonrisa favorita 💖",
    "Contigo todo es más bonito 🌸",
    "Eres a quien mas aprecio 💖",
    "Tu risa es mi canción preferida ",
    "Te quiero hoy, mañana y siempre 💕",
    "Cada día es un regalo por que esta tu 🎁",
    "Me haces feliz con solo existir ✨",
    "Tu voz es mi sonido favorito :)",
    "Eres mi mejor pensamiento al despertar ☀️",
    "Gracias por ser mi compañera y amiga 🤍",
      "Eres la mejor parte de mis días 🌞",
  "Tus mensajitos me hace más fuerte 💪",
  "Si pudiera elegir, te elegiría mil veces 💕",
  "Me encanta cuando sonríes, iluminas todo ✨",
  "Eres mi pedacito de cielo en la tierra 💖",
  "Desde que llegaste, todo tiene más sentido 🌹",
    "Eres mi inspiración diaria 🌟",
  "Gracias por existir 🌷",
  "Eres mi principio y mi destino ❤️",  
  "Mi lugar favorito siempre será a tu lado ",
  "Tu eres mi energía infinita 🔋",
  "Eres la razón de mis sonrisas más sinceras 😊",
  "Me haces creer en lo mágico de la vida ✨",
  "eres lo más bonito que me ha pasado 💞",
    "Contigo, cada momento es especial 🌟",
];
const container = document.querySelector(".container");

/* Crear algunos mensajes fijos */
function createFixedMessages() {
  for (let i = 0; i < 1; i++) {
    const msg = document.createElement("div");
    msg.className = "message-fixed";
    msg.textContent = messages[Math.floor(Math.random() * messages.length)];

    // margen de seguridad (10% a 90%)
    msg.style.top = (Math.random() * 80 + 10) + "%";
    msg.style.left = (Math.random() * 80 + 10) + "%";

    container.appendChild(msg);
  }
}

/* Crear mensajes flotantes */
function createFloatingMessage() {
  const msg = document.createElement("div");
  msg.className = "message-float";
  msg.textContent = messages[Math.floor(Math.random() * messages.length)];

  // margen de seguridad (10% a 90%)
  msg.style.top = (Math.random() * 80 + 10) + "%";
  msg.style.left = (Math.random() * 80 + 10) + "%";

  container.appendChild(msg);

setInterval(() => {
  for (let i = 0; i < 1; i++) {
    createFloatingMessage();
  }
}, 4750);

setTimeout(() => {
  msg.remove();
}, 4800);
}

/* Corazones animados en el fondo */
function createHearts() {
  const heartsContainer = document.getElementById("hearts");
setInterval(() => {
  for (let i = 0; i < 4; i++) {  // genera 3 corazones de golpe
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 25 + 10) + "px"; 
    heart.style.animationDuration = (Math.random() * 4 + 3) + "s"; 

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 8000); // dura más antes de desaparecer
  }
}, 800); // cada 0.8s se lanzan varios corazones
}

/* Inicialización */
createFixedMessages();
setInterval(createFloatingMessage, 2000);
createHearts();
