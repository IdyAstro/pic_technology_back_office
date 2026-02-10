export class Experience {
    id!: number | null;
    titre!: string;
    description!: string;

    constructor(id: number | null, titre: string, description: string) {
        this.id = id;
        this.titre = titre;
        this.description = description;
    }
}
