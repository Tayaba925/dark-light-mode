// ─── Theme Toggle with localStorage ─────────────────────

const html        = document.documentElement;
const toggleBtn   = document.getElementById("themeToggle");
const themeIcon   = document.getElementById("themeIcon");
const themeLabel  = document.getElementById("themeLabel");

// Check saved theme, then system preference, then default to light
function getInitialTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) return saved;
  // Detect system preference
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    themeIcon.textContent  = "🌞";
    themeLabel.textContent = "Light";
  } else {
    themeIcon.textContent  = "🌙";
    themeLabel.textContent = "Dark";
  }
}

// Apply on page load (before paint to avoid flash)
applyTheme(getInitialTheme());

// Toggle on click
toggleBtn.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ─── Hamburger menu ──────────────────────────────────────

const menuToggle = document.getElementById("menuToggle");
const navMenu    = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("is-open");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
  });
});

// ─── Sticky navbar shadow on scroll ──────────────────────

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? "0 2px 16px rgba(0,0,0,0.3)"
    : "none";
});
