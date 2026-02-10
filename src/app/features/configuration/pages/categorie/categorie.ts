import { Volet } from "../volet/volet";

export class Categorie {
    id!: number | null;
    titre!: string;
    volet?: Volet;

    constructor(id: number | null, titre: string, volet?: Volet){
        this.id = id;
        this.titre = titre;
        this.volet = volet;
    }
}
