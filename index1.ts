import generatedNative = require("next/dist/build/swc/generated-native");

interface Bille{
nombreDeBilles:number;
nombreJoueur:number;
couleurBille:string;
nombreDeBilleParPersonne:number;
nomDuJeu:string ;
nombreDeBilleaMiser:number;
nombreDeBilleGagnerParJoueur:number;
nombreDeBilleGagnerParUnJoueur:number;
formeDesBilles:string[];
}


interface Joueur {
    nom: string;
    score: number;
    cartesEnMain: string[];
    cartesSurLaTable: string[];
    estCeQueLeJoueurPeutJouer: boolean;
    tour: number;
    estCeQueLeJoueurAGagne: boolean;
}

interface UnePartie {
    nomDuJeu: string;
    nombreDeCarte: number;
    nombreDeJoueurs: number;
    nombreDeJoueursMax: number;
    scoreMax: number;
    joueurs: Joueur[];
    estCeQueLeJeuTermine: boolean;
    dateDeDebut: Date | string;
    dateDeFin: Date | string;
    quiAGagne: string | null;
    variablecomposite: string | Date | number | boolean
}


interface Carte {
    nom:string,
    couleur:string,
    type:string,
    valeur:string|number,
}
let carte1:Carte = {
    nom : "coeur",
    couleur :"rouge",
    type :"2 de coeur",
    valeur : 2 ,
}

function afficheMessage(affiche:string):void{
    console.log(affiche);
}
afficheMessage("je joue aux cartes");

function saisirNombreCarte():number{
    const valeurSaisie = prompt ("Entre un nombre");
    const nombreRecuperer = parseInt(valeurSaisie || "0" ,10);
    return  nombreRecuperer;
}
//saisirNombreCarte()
// ou appeler avec une declaration de variable
let appelerfonctionNombreCarte = saisirNombreCarte();
afficheMessage("le nom est" + appelerfonctionNombreCarte)



//afficher le nom de carte ecrire par l'utilisateur
function recupererNomCarte():string{
    const valeurSaisie2 = prompt("Entrer le nom");
    return valeurSaisie2 || "aucun nom";
}
recupererNomCarte();