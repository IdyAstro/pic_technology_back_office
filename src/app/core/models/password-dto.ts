export class PasswordDTO {
    oldPwd!: string;
    newPwd!: string;

    constructor(olPwd: string, newPwd: string) {
        this.oldPwd = olPwd;
        this.newPwd = newPwd;
    }
}
