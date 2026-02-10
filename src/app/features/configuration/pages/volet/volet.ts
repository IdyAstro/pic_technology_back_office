export class Volet {
    id!: null | number;
    titre!: string;

    constructor(id: null | number, titre: string){
        this.id = id;
        this.titre = titre;
    }
}
