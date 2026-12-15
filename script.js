// ===== CONFIGURAÇÃO DA JF BARBEARIA =====
// Número que já estava configurado no site anterior.
// Para trocar, edite só esta linha (código do país + DDD + número, só dígitos).
const WHATSAPP_NUMBER = "5599988297623";

const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const openWhatsApp = (message) => window.open(waLink(message), "_blank", "noopener");

// Menu do celular
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

// Botões de serviço -> pré-seleciona no formulário e desce até ele
const serviceSelect = document.getElementById("fService");
document.querySelectorAll("[data-book]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const service = btn.dataset.book;
    [...serviceSelect.options].forEach((o) => {
      if (o.value === service || o.text === service) serviceSelect.value = o.value;
    });
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  });
});

// Botões de variedades -> pergunta direta no WhatsApp
document.querySelectorAll("[data-product]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openWhatsApp(
      `Olá! Vim pelo site da JF Barbearia e quero saber mais sobre ${btn.dataset.product}. Pode me passar disponibilidade e valor?`
    );
  });
});

// Botões genéricos de WhatsApp
document.querySelectorAll("[data-wa]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.wa === "localizacao") {
      openWhatsApp("Olá! Vim pelo site da JF Barbearia. Pode me mandar a localização da barbearia?");
    } else {
      openWhatsApp("Olá! Vim pelo site da JF Barbearia e quero agendar um horário.");
    }
  });
});

// Formulário de agendamento -> monta a mensagem do WhatsApp
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const service = serviceSelect.value;
  const day = document.getElementById("fDay").value.trim();
  const time = document.getElementById("fTime").value.trim();

  let msg = "Olá! Vim pelo site da JF Barbearia e quero agendar um horário.";
  if (name) msg += `\nNome: ${name}`;
  msg += `\nServiço: ${service}`;
  if (day) msg += `\nDia preferido: ${day}`;
  if (time) msg += `\nHorário preferido: ${time}`;
  openWhatsApp(msg);
});

// Galeria ampliada
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll(".g-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImg.src = item.dataset.full;
    lightbox.hidden = false;
  });
});
const closeLightbox = () => { lightbox.hidden = true; lightboxImg.src = ""; };
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// Animação ao rolar
const observer = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
