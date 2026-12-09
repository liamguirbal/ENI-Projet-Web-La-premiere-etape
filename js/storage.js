export function init() {
  const savedTheme = localStorage.getItem("siteTheme") || "light";
  const themeSelect = document.getElementById("siteTheme");
  if (themeSelect) {
    themeSelect.value = savedTheme;
  }

  const savedDisplayMode = localStorage.getItem("displayMode") || "liste";
  const radio = document.querySelector(
    `input[name="DisplayMode"][value="${savedDisplayMode}"]`,
  );
  if (radio) {
    radio.checked = true;
  }

  //Fonction Auto Invoquée pour le changement de couleur en fonction du thème.
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  // On renvoie les valeurs pour pouvoir les utiliser ailleurs
  return {
    theme: savedTheme,
    displayMode: savedDisplayMode,
  };
}
