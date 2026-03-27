let nomDuJeu: string = "poker";

class player {
    nom:string = "";
    score: number = 0;
    tourDeJeu:number = 0;
    joueurActuel: string = "";
    gagnant: boolean = false;

    constructor(nom: string){
        this.nom = nom;
        this.score = 0;
        this.tourDeJeu = 0;
    }

    ecrireMessage(message: string): void {
        console.log(message);
    }

    LeTourDeJeu(tour: number):void {
        this.tourDeJeu += tour;
        this.ecrireMessage(`joueur ${this.nom} est à  ${this.tourDeJeu} tour`);
    }

    toutLesscores(points: number): void {
        this.score += points;
        this.ecrireMessage(`joueur ${this.nom} compte ${points} points. score: ${this.score}.`);
    }

    afficheGagnant(): void {
        this.gagnant = true;
        this.ecrireMessage(`joueur${this.nom} a gagné la partie!`);
    }

       affichetypedejeu(): void {
        this.ecrireMessage(`Le type de jeu est: ${nomDuJeu}`);
    }

}
 let player001:player = new player ("001");
    player001.ecrireMessage("BIENVENUE DANS LE JEU");
    player001.LeTourDeJeu(4);
    player001.toutLesscores(10);
    player001.afficheGagnant();
    player001. affichetypedejeu();




