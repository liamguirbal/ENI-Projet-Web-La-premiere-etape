import { init } from "./storage.js";
//On récupère ce qu'on a Return dans L'analyse du Storage
const pref = init(); //Init est un objet. Il contient theme et displayMode.
//La valeur vide pour qu'elle existe simplement avant son utilisation.
let dataFixe;

fetch("../promoDWWM.json")
  .then((response) => response.json())
  .then((data) => selectionDisplayMode(data))
  .catch((err) => console.log(err));

const corpsDesCartes = document.getElementById("corpsDesCartes");
const corpsDeTableau = document.getElementById("corpsDeTableau");
//Renvoie la balise table
const vueListe = document.querySelector(".tableauEtudiants");

//Doit prendre un paramètres. C'est ULTRA PROPRE
function selectionDisplayMode(data, choixTemp = pref.displayMode) {
  if (choixTemp === "cartes") {
    vueListe.classList.add("hidden");
    corpsDesCartes.classList.remove("hidden");
    afficherCartes(data);
  } else {
    corpsDesCartes.classList.add("hidden");
    vueListe.classList.remove("hidden");
    afficherListe(data);
  }
  dataFixe = data;
}

function afficherListe(data) {
   corpsDeTableau.innerHTML = ""; //ON VIDE Le tableau au cas ou.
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

    ligne.append(profilNom, profilPrenom, profilVille, profilLien);
    corpsDeTableau.appendChild(ligne);
  });
}

function afficherCartes(data) {
  corpsDesCartes.innerHTML = ""; //On vide les cartes au cas ou
  data.apprenants.forEach((apprenant) => {
    let carte = document.createElement("div");
    carte.classList.add("carte");

    let profilNom = document.createElement("p");
    profilNom.innerText = apprenant.nom;

    let profilPrenom = document.createElement("p");
    profilPrenom.innerText = apprenant.prenom;

    let profilVille = document.createElement("p");
    profilVille.innerText = apprenant.ville;

    let profilLien = document.createElement("p");
    let profilLienURL = document.createElement("a");
    profilLienURL.textContent = "Détail";
    profilLienURL.setAttribute("href", "link");
    profilLien.appendChild(profilLienURL);

    carte.append(profilNom, profilPrenom, profilVille, profilLien);
    corpsDesCartes.appendChild(carte);
  });
}

//affichage Sur la page d'Acceuil : id = affichageFieldset

const changementDAffichageBouton = document.getElementById("affichageFieldset");

changementDAffichageBouton.addEventListener("change", (event) => {
  const displayModeTemporaire = event.target.value;
  console.log("Changement d'affichage temporaire vers : " + displayModeTemporaire);
  selectionDisplayMode(dataFixe, displayModeTemporaire)
});


