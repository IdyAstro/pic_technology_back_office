export class Produits {
    id!: number | null;
    nom!: string;
    url!: string;
    description!: string;
    photoUrl?: string;

    constructor(id: number | null, nom: string, url: string, description: string, photoUrl?: string) {
        this.id = id;
        this.nom = nom;
        this.url = url;
        this.description = description;
        this.photoUrl = photoUrl;
    }

}
