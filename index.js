var nombreDeCarte = 40;
var nomDuJeu = ["huit américain", "Poker", "UNO"];
var nomDuJeuEnCours = "Poker";
//variable qui  indique un etat
//recherche typage avancé
var jeuTermine = false;
var jeuPasTermine = true;
var nombreDeJoueurs = 4;
var nombreDeJoueurMax = 6;
var score = 0;
var scoreMax = 100;
function afficheNomDuJeuEnCours() {
    console.log("Jeu en cours: " + nomDuJeuEnCours);
}
function afficheListeDesJeux() {
    console.log("Liste des jeux: " + nomDuJeu);
}
function afficheNombreDeCarte() {
    console.log("Nombre de cartes: " + nombreDeCarte);
}
afficheNomDuJeuEnCours();
afficheListeDesJeux();
afficheNombreDeCarte();
