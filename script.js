// ==========================
// CONFIGURATION
// ==========================
const WHATSAPP_NUMBER = "243819722483"; // format international sans +

const products = [
  { id: "crevette", title: "Crevette fraîche", img: "crevette.png", desc: "Crevettes fraîches, calibre moyen, bon pour friture et sauces." },
  { id: "makoko", title: "Makoko", img: "makoko.png", desc: "Poisson local Makoko — chair ferme, idéal au braisé." },
  { id: "mabundu", title: "Mabundu", img: "mabundu.png", desc: "Mabundu frais, goût délicat, parfait pour soupe."},
  { id: "tilapia", title: "Tilapia", img: "tilapia.png", desc: "Tilapia élevé localement, chair blanche et douce." },
  { id: "capitaine", title: "Capitaine", img: "capitaine.png", desc: "Capitaine (poisson de rivière) — prisé pour sa taille."},
  { id: "sol", title: "Sol (Poisson plat)", img: "sol.png", desc: "Sol, texture fine, excellent pour cuisson grillée."}
];

// ==========================
// FONCTIONS UTILES
// ==========================
function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ==========================
// AFFICHAGE DES PRODUITS
// ==========================
const grid = document.getElementById("grid");
products.forEach((p) => {
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `
    <img class="card-img" src="${p.img}" alt="${p.title}">
    <div class="card-body">
      <h3>${p.title}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-foot">
        <strong class="muted">${p.price}</strong>
        <div>
          <button class="btn btn-outline js-open" data-id="${p.id}">Voir</button>
          <a class="btn btn-primary js-whats" href="${whatsappUrl(`Bonjour, je souhaite commander : ${p.title}. Combien coûte-t-il et disponibilité ?`)}" target="_blank" rel="noopener">Discuter</a>
        </div>
      </div>
    </div>
  `;
  grid.appendChild(el);
});

// ==========================
// MODAL PRODUIT
// ==========================
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalWhats = document.getElementById("modalWhats");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");

document.body.addEventListener("click", (e) => {
  const open = e.target.closest(".js-open");
  if (open) {
    const id = open.dataset.id;
    const p = products.find((x) => x.id === id);
    if (!p) return;
    modalImg.src = p.img;
    modalTitle.textContent = p.title;
    modalDesc.textContent = `${p.desc} — ${p.price || "À demander"}`;
    modalWhats.href = whatsappUrl(`Bonjour, je souhaite commander : ${p.title}. Merci de m'indiquer le prix et la disponibilité.`);
    modal.setAttribute("aria-hidden", "false");
  }
  if (e.target === modal || e.target === modalClose || e.target === modalCloseBtn) {
    modal.setAttribute("aria-hidden", "true");
  }
});

// ==========================
// HEADER WHATSAPP CTA
// ==========================
const heroWhats = document.getElementById("heroWhats");
const whatsappTop = document.getElementById("whatsappTop");
if (heroWhats) heroWhats.href = whatsappUrl("Bonjour, je souhaite commander des poissons chez BIO FISH.");
if (whatsappTop) whatsappTop.href = whatsappUrl("Bonjour, je souhaite commander des poissons chez BIO FISH.");

// ==========================
// FORMULAIRE DE CONTACT
// ==========================
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const sendWhats = document.getElementById("sendWhats");
const sendEmail = document.getElementById("sendEmail");

function isValidName(name) {
  // Seulement lettres, espaces et accents
  return /^[A-Za-zÀ-ÿ\s'-]+$/.test(name);
}

function clearForm() {
  nameInput.value = "";
  phoneInput.value = "";
  messageInput.value = "";
}

if (sendWhats) {
  sendWhats.addEventListener("click", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const msg = messageInput.value.trim();

    if (!name || !msg) {
      formStatus.textContent = "❌ Nom et message obligatoires.";
      formStatus.style.color = "white";
      return;
    }

    if (!isValidName(name)) {
      formStatus.textContent = "⚠️ Le nom ne doit contenir que des lettres.";
      formStatus.style.color = "white";
      return;
    }

    const text = `Bonjour, je m'appelle ${name}.\nTéléphone: ${phone || "—"}\nMessage: ${msg}`;
    window.open(whatsappUrl(text), "_blank");
    clearForm();
    formStatus.textContent = "✅ Message envoyé via WhatsApp.";
    formStatus.style.color = "green";
  });
}

// ==========================
// ENVOI EMAIL
// ==========================
if (sendEmail) {
  sendEmail.addEventListener("click", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const msg = messageInput.value.trim();

    if (!name || !msg) {
      formStatus.textContent = "❌ Nom et message obligatoires.";
      formStatus.style.color = "red";
      return;
    }

    if (!isValidName(name)) {
      formStatus.textContent = "⚠️ Le nom ne doit contenir que des lettres.";
      formStatus.style.color = "orange";
      return;
    }

    const subject = encodeURIComponent("Message BIO FISH");
    const body = encodeURIComponent(`Nom : ${name}\nTéléphone : ${phone}\nMessage : ${msg}`);
    window.location.href = `mailto:danielsolo978@gmail.com?subject=${subject}&body=${body}`;
    clearForm();
    formStatus.textContent = "✅ Message envoyé par email.";
    formStatus.style.color = "green";
  });
}

// ==========================
// DIVERS
// ==========================
document.getElementById("year").textContent = new Date().getFullYear();
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });
}