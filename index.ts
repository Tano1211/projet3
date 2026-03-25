const nombreDeCarte:number = 40;
const nomDuJeu:string[] = ["huit américain", "Poker", "UNO"];
const nomDuJeuEnCours:string = "Poker";
//variable qui  indique un etat
//recherche typage avancé

let jeuTermine:boolean = false;
let jeuPasTermine:boolean = true;

let nombreDeJoueurs:number = 4;
let nombreDeJoueurMax:number = 6;

let score:number = 0;
let scoreMax:number = 100;



function afficheNomDuJeuEnCours():void{
    console.log("Jeu en cours: " + nomDuJeuEnCours);
}
function afficheListeDesJeux():void{
    console.log("Liste des jeux: " + nomDuJeu);
}
function afficheNombreDeCarte():void{
    console.log("Nombre de cartes: " + nombreDeCarte);
}

afficheNomDuJeuEnCours();
afficheListeDesJeux();
afficheNombreDeCarte();


