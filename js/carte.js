import { init } from "./storage.js";
init();

//On import les données du JSON, comme dans Profil.js
fetch("../promoDWWM.json")
  .then((response) => response.json())
  .then((data) => afficherMarkers(data))
  .catch((err) => console.log(err));


// C'est les coordonnés de paris
const map = L.map("map").setView([48.866667 , 2.333333], 5); 
//On ajoute la couche visible : 
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

function afficherMarkers(data) {
//On fait un forEach pour faire les Markers
data.apprenants.forEach((apprenant) => {
  if (apprenant.coordonnees?.latitude && apprenant.coordonnees?.longitude) {
  L.marker([apprenant.coordonnees.latitude, apprenant.coordonnees.longitude])
  .addTo(map)
  .bindPopup(`${apprenant.prenom} habite à ${apprenant.ville} !`)
  }});

}

//L'IA m'a aidé car les instructions de Leaflet sont pour Leaflet V2. Je me suis orienté vers le CDN Classique et L.map, qui est plus simple sur un projet natif.
