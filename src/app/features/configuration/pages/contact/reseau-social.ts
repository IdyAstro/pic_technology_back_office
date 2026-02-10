export class ReseauSocial {

    id!: number | null;
    icon!: string;
    url!: string;

    constructor(id: number | null, icon: string, url: string) {
        this.id = id;
        this.icon = icon;
        this.url = url;
    }
}
