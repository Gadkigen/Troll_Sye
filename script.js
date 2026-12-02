const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

const themeButton = document.querySelector(".theme-toggle");
if (localStorage.getItem("portfolio-theme") === "light") document.body.classList.add("light");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
});

const roles = ["Aspiring Software Developer", "Python Programmer", "Cybersecurity Enthusiast"];
let roleIndex = 0;
const roleElement = document.getElementById("typed-role");
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.style.opacity = "0";
  setTimeout(() => {
    roleElement.textContent = roles[roleIndex];
    roleElement.style.opacity = "1";
  }, 220);
}, 2600);
roleElement.style.transition = "opacity .22s ease";

document.getElementById("year").textContent = new Date().getFullYear();

// This form uses mailto so it works without a backend. Replace the address below.
const portfolioEmail = "your.email@example.com";
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name");
  const email = form.get("email");
  const message = form.get("message");
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
});
