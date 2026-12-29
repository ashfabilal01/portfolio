const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}

menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

const sections = document.querySelectorAll("main section");
const topLink = document.getElementById("top");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top < 150) current = section.id;
  });
  nav.querySelectorAll("a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
  topLink.hidden = window.scrollY < 400;
});

const form = document.getElementById("form");

form.addEventListener("submit", event => {
  event.preventDefault();
  let valid = true;
  form.querySelectorAll("input, textarea").forEach(field => {
    const value = field.value.trim();
    let error = "";
    if (!value) error = "Please fill in your " + field.id + ".";
    else if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Enter an email like name@example.com.";
    field.nextElementSibling.textContent = error;
    field.setAttribute("aria-invalid", error !== "");
    if (error) valid = false;
  });
  document.getElementById("status").textContent = valid
    ? "Your details look right. This demo does not send messages, so please email me directly."
    : "Please fix the errors above.";
});

const header = document.querySelector("header");

function updateHeader() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.style.setProperty("--p", max > 0 ? window.scrollY / max : 0);
  if (window.scrollY > 80) header.classList.add("small");
  if (window.scrollY < 20) header.classList.remove("small");
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if ("IntersectionObserver" in window) {
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        watcher.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll(".tile, .card, #roadmap li").forEach(item => {
    item.classList.add("reveal");
    watcher.observe(item);
  });
}

document.addEventListener("touchstart", () => {}, { passive: true });

document.addEventListener("keydown", event => {
  if (event.key === "Escape") setMenu(false);
});

document.addEventListener("click", event => {
  if (!header.contains(event.target)) setMenu(false);
});
