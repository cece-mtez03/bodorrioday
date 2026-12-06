/* =========================================================
   BODORRIO DAY · JavaScript
   Flujo: puertas → imagen de portada → menú de tarjetas → vistas
   ========================================================= */

const entrance = document.querySelector("#entrance");
const doors = document.querySelector("#doors");
const openButton = document.querySelector("#openButton");
const enterButton = document.querySelector("#enterButton");
const home = document.querySelector("#home");
const menuView = document.querySelector("#menuView");
const dayView = document.querySelector("#dayView");
const openDay = document.querySelector("#openDay");
const homeButton = document.querySelector("#homeButton");

/* ---------- 0. Proporción real de las puertas (horizontal / vertical) ---------- */

const portraitQuery = window.matchMedia("(orientation: portrait)");

function updateDoorsRatio() {
  const src = portraitQuery.matches
    ? "assets/doors-vertical.webp"
    : "assets/doors-horizontal.webp";
  const img = new Image();

  img.onload = () => {
    if (img.naturalHeight) {
      doors.style.setProperty("--doors-ratio", img.naturalWidth / img.naturalHeight);
    }
  };
  img.src = src;
}

updateDoorsRatio();
portraitQuery.addEventListener("change", updateDoorsRatio);

let isOpen = false;
let isReady = false;
let hasEntered = false;

/* ---------- 1. Abrir las puertas ---------- */

function openDoors() {
  if (isOpen) return;

  isOpen = true;
  entrance.classList.add("is-open");

  // Cuando la animación termina, se puede pulsar para entrar al menú.
  window.setTimeout(() => {
    isReady = true;
    entrance.classList.add("is-ready");
    enterButton.tabIndex = 0;
  }, 1800);
}

doors.addEventListener("click", openDoors);
openButton.addEventListener("click", openDoors);

// Permite abrir con Enter/Espacio si el foco está sobre una puerta.
doors.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openDoors();
  }
});

/* ---------- 2. Entrar al menú ---------- */

function enterMenu() {
  if (!isReady || hasEntered) return;

  hasEntered = true;
  entrance.classList.add("is-leaving");

  window.setTimeout(() => {
    entrance.hidden = true;
    home.hidden = false;
    window.scrollTo(0, 0);

    // Siguiente frame para que la transición de entrada se aplique.
    requestAnimationFrame(() => home.classList.add("is-visible"));
  }, 700);
}

entrance.addEventListener("click", enterMenu);

/* ---------- 3. Vistas: menú ↔ El día ---------- */

function showView(view) {
  menuView.hidden = view !== "menu";
  dayView.hidden = view !== "day";
  window.scrollTo({ top: 0, behavior: "auto" });
}

openDay.addEventListener("click", () => showView("day"));
homeButton.addEventListener("click", () => showView("menu"));

/* ---------- 4. Precarga en segundo plano ---------- */

// Cuando la página ya ha cargado y el navegador está libre, se descargan
// las imágenes del menú (están ocultas y no se pedirían hasta entrar).
function preloadMenuImages() {
  document.querySelectorAll(".card__art img").forEach((img) => {
    const preload = new Image();
    preload.decoding = "async";
    preload.src = img.currentSrc || img.src;
  });
}

window.addEventListener("load", () => {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preloadMenuImages, { timeout: 3000 });
  } else {
    window.setTimeout(preloadMenuImages, 1200);
  }
});
