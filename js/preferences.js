//----------------Enregistrements des Préférences------------------
const form = document.getElementById("preferencesForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const theme = document.getElementById("siteTheme").value;
  const displayMode = document.querySelector('input[name="DisplayMode"]:checked').value;

  localStorage.setItem("siteTheme", theme);
  localStorage.setItem("displayMode", displayMode);
});