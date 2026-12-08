// Menu mobile
const burger = document.querySelector(".burger");
const links = document.querySelector(".nav-links");
if (burger && links) {
  burger.addEventListener("click", () => links.classList.toggle("open"));
}

// Surligne le lien de la page en cours
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href").split("/").pop() === current) a.classList.add("active");
});

// Année du pied de page
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
