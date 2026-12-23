// 1. Type your email between the quotes
const EMAIL = "";

const emailButton = document.getElementById("email");
if (EMAIL) {
  emailButton.href = "mailto:" + EMAIL;
  emailButton.textContent = EMAIL;
} else {
  emailButton.hidden = true; // hidden until an email is added
}

// 2. Mobile menu
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

// 3. Highlight the section you are reading
const observer = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    nav.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("active", a.hash === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section").forEach((s) => observer.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();
