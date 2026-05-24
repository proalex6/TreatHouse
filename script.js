const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const toast = document.createElement("div");
toast.className = "order-toast";
toast.setAttribute("role", "status");
toast.setAttribute("aria-live", "polite");
toast.textContent = "Opening WhatsApp order chat...";
document.body.appendChild(toast);

let toastTimer;

function showToast() {
  window.clearTimeout(toastTimer);
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function updateActiveNav() {
  const current = sections
    .map((section) => ({
      id: section.id,
      top: Math.abs(section.getBoundingClientRect().top - 120),
    }))
    .sort((a, b) => a.top - b.top)[0];

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", current && link.getAttribute("href") === `#${current.id}`);
  });
}

document.querySelectorAll(".js-order-link").forEach((link) => {
  link.addEventListener("click", showToast);
});

window.addEventListener("scroll", () => {
  updateHeader();
  updateActiveNav();
});

updateHeader();
updateActiveNav();
