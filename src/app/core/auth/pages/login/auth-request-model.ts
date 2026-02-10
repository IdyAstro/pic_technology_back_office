export class AuthRequestModel {
    email: string
    motDePasse: string
    constructor(email: string, motDePasse: string){
        this.email = email;
        this.motDePasse = motDePasse;
    }
}
