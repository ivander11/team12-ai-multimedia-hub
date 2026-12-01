const themeKey = "team12-theme";
const themePreference = window.matchMedia("(prefers-color-scheme: dark)");

function savedTheme() {
  try {
    const value = localStorage.getItem(themeKey);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

let selectedTheme = savedTheme();
const systemTheme = () => themePreference.matches ? "dark" : "light";
document.documentElement.dataset.theme = selectedTheme || systemTheme();

document.addEventListener("DOMContentLoaded", () => {
  const headerNav = document.querySelector(".site-header nav");
  if (!headerNav) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";

  function renderTheme() {
    const theme = selectedTheme || systemTheme();
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }

  button.addEventListener("click", () => {
    selectedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeKey, selectedTheme);
    } catch {
      // The theme still works on this page when browser storage is unavailable.
    }
    renderTheme();
  });

  themePreference.addEventListener("change", renderTheme);
  renderTheme();
  headerNav.append(button);
});
