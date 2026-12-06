/* =========================================================
   BODORRIO DAY · JavaScript
   Flujo: puertas → imagen de portada → menú de tarjetas → vistas
   ========================================================= */

const entrance = document.querySelector("#entrance");
const doors = document.querySelector("#doors");
const openButton = document.querySelector("#openButton");
const enterButton = document.querySelector("#enterButton");
const home = document.querySelector("#home");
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

/* ---------- 3. Vistas: menú ↔ páginas interiores ---------- */

const viewEls = document.querySelectorAll(".view");

function showView(name, { push = true } = {}) {
  const active = document.querySelector(`.view[data-view="${name}"]`);
  if (!active) return;

  viewEls.forEach((view) => {
    view.hidden = view !== active;
  });

  // El botón de inicio (casa) aparece en todas las páginas menos en el menú.
  homeButton.hidden = name === "menu";

  // El mapa y el formulario solo se descargan cuando se abren por primera vez.
  active.querySelectorAll("iframe[data-src]").forEach((frame) => {
    frame.src = frame.dataset.src;
    frame.removeAttribute("data-src");
  });

  window.scrollTo({ top: 0, behavior: "instant" });

  // Así el botón "atrás" del móvil vuelve al menú en lugar de salir de la web.
  if (push && name !== "menu") {
    history.pushState({ view: name }, "");
  }
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.open));
});

homeButton.addEventListener("click", () => {
  if (history.state && history.state.view) {
    history.back();
  } else {
    showView("menu", { push: false });
  }
});

window.addEventListener("popstate", (event) => {
  const view = event.state && event.state.view ? event.state.view : "menu";
  showView(view, { push: false });
});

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
