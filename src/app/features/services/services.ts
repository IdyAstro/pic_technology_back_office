import { Categorie } from "../configuration/pages/categorie/categorie";

export class Services {

    id!: number | null;
    nom!: string;
    categorie?: Categorie;
    photoUrl?:string;

    constructor(id: number | null, nom: string, categorie?: Categorie,photoUrl?:string) {
        this.id = id;
        this.nom = nom;
        this.categorie = categorie;
        this.photoUrl = photoUrl;
    }
}
