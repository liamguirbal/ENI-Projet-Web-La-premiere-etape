//----------------Variables-------------------------
const form = document.getElementById("preferencesForm");
const themeSelect = document.getElementById("siteTheme");

//----------------A l'ouverture de la page-------------------------
import { init } from "../js/storage.js";

init();

//------------------Enregistrements des Préférences------------------
form.addEventListener("submit", (event) => {
  event.preventDefault(); //PreventDefault empeche le rechargement de la page, ce qui est le fonctionnement de base d'un bouton type submit.
  const theme = themeSelect.value;
  const displayMode = document.querySelector('input[name="DisplayMode"]:checked').value;

  localStorage.setItem("siteTheme", theme);
  localStorage.setItem("displayMode", displayMode);
  init();
});


//L'IA m'a aidé pour optimisé le code. Je n'arrivait pas faire que les boutons radios se cochaient de la dernière valeur facilement. Il m'a généré cet argument 

//const radio = document.querySelector(`input[name="DisplayMode"][value="${savedDisplayMode}"]`);

