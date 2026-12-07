fetch("../promoDWWM.json")
  .then((response) => response.json())
  .then((data) => afficherData(data))
  .catch((err) => console.log(err));

function afficherData(data) {
  console.log("Recherche des data...");
  console.log(data);
  console.log("Données d'analyse de test");
  console.log(data.apprenants);
  console.log(data.apprenants[0]); //Affiche les infos sur Liam Guirbal
  console.log(data.apprenants[0].nom); //Affiche GUIRBAL

  const corpsDeTableau = document.getElementById("corpsDeTableau");

  data.apprenants.forEach((apprenant) => {
    let ligne = document.createElement("tr");

    let profilNom = document.createElement("td");
    profilNom.innerText = apprenant.nom;

    let profilPrenom = document.createElement("td");
    profilPrenom.innerText = apprenant.prenom;

    let profilVille = document.createElement("td");
    profilVille.innerText = apprenant.ville;

    let profilLien = document.createElement("td");
    let profilLienURL = document.createElement("a");
    profilLienURL.textContent = "Détail";
    profilLienURL.setAttribute("href", "link");
    profilLien.appendChild(profilLienURL);

    corpsDeTableau.append(profilNom, profilPrenom, profilVille, profilLien);
    corpsDeTableau.appendChild(ligne);
  });
}
