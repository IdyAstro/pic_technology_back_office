export class Administrateur {

    id?: number;
    nom: string;
    prenom: string;
    email: string;

    constructor(nom: string, prenom: string, email: string, id?: number){
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email
    }
}
