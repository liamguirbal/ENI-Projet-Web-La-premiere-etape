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
  afficherInfoClassiques();

  // On renvoie les valeurs pour pouvoir les utiliser ailleurs
  return {
    theme: savedTheme,
    displayMode: savedDisplayMode,
  };
}
//Affichage des infos communes.
export function afficherInfoClassiques() {
  fetch("../promoDWWM.json")
    .then((res) => res.json())
    .then((data) => {
      const titre = document.getElementById("titrePrincipal");
      if (titre) {
        titre.innerText = `Promo ${data.infosPromo.nomPromo}`;
      }
      const sousTitre = document.getElementById("debutEtFinDeFormation");
      if (sousTitre) {
        sousTitre.innerHTML = `Formation du <strong>${data.infosPromo.dateDebutFormation}</strong> au
          <strong>${data.infosPromo.dateFinFormation}</strong>`;
      }
      const nbApprenants = document.getElementById("nbApprenants");
      if (nbApprenants) {
        nbApprenants.innerHTML = `Nombre d'apprenants : <strong>${data.infosPromo.nombreApprenants}</strong>`;
      }

      const descriptionFormation = document.getElementById(
        "descriptionFormation",
      );
      if (descriptionFormation) {
        descriptionFormation.innerHTML = `${data.infosPromo.descriptionPromotion}<br><br>${data.infosPromo.descriptionFormation}`;
      }
    })
    .catch((err) => console.log(err));
}
