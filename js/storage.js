export function init() {
  const savedTheme = localStorage.getItem("siteTheme") || "light";
  const themeSelect = document.getElementById("siteTheme");
  if (themeSelect) {
    themeSelect.value = savedTheme;
  }

  const savedDisplayMode = localStorage.getItem("displayMode") || "liste";
  const radio = document.querySelector(
    `input[name="DisplayMode"][value="${savedDisplayMode}"]`
  );
  if (radio) {
    radio.checked = true;
  }

  // On renvoie les valeurs pour pouvoir les utiliser ailleurs
  return {
    theme: savedTheme,
    displayMode: savedDisplayMode,
  };
}