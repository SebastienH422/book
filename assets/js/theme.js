const button = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-icon");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  icon.textContent = theme === "dark" ? "☀️" : "🌙";

  localStorage.setItem("theme", theme);
}

// Récupération du thème sauvegardé
const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

// Changement de thème
button.addEventListener("click", () => {
  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  setTheme(currentTheme === "dark" ? "light" : "dark");
});