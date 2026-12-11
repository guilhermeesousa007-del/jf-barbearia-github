// JF Barbearia — interações do site
const WHATSAPP_NUMBER = "559988297623";

const WHATSAPP_MESSAGES = {
  agendamento: "Olá! Vim pelo site da JF Barbearia e gostaria de agendar um horário. Poderia me informar os horários disponíveis?",
  informacoes: "Olá! Vim pelo site da JF Barbearia e gostaria de saber mais informações sobre os serviços e produtos."
};

function buildWhatsAppUrl(type) {
  const message = WHATSAPP_MESSAGES[type] || WHATSAPP_MESSAGES.informacoes;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-wa]").forEach((element) => {
  element.href = buildWhatsAppUrl(element.dataset.wa);
  element.target = "_blank";
  element.rel = "noopener noreferrer";
});

// Menu para celular
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
      menuToggle.textContent = "☰";
    });
  });
}

// Filtros da galeria
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      item.style.display = (filter === "all" || item.dataset.category === filter) ? "block" : "none";
    });
  });
});

// Lightbox (ampliação das imagens da galeria)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxTag = document.getElementById("lightboxTag");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  if (lightbox) lightbox.classList.remove("open");
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.dataset.title || "Imagem da galeria JF Barbearia";
    lightboxTitle.textContent = item.dataset.title || "";
    lightboxTag.textContent = item.dataset.tag || "";
    lightbox.classList.add("open");
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Animações ao rolar a página
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// Ano automático no rodapé
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
