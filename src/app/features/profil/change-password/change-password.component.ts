import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { ModalService } from '../../../shared/services/modal.service';
import { PasswordDTO } from '../../../core/models/password-dto';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent implements OnInit {

  protected passwordForm!: FormGroup;
  protected isAttemp: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";

  constructor(private fb: FormBuilder, private modalService: ModalService, private authService: AuthService) { }

  ngOnInit(): void {
    this.passwordForm = this.fb.group({
      oldPwd: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(250)]],
      newPwd: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(250)]],
      confPwd: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(250)]]
    });
  }

  submitForm() {
    this.showAlert = false;
    if(this.passwordForm.value.newPwd != this.passwordForm.value.confPwd){
      this.alertMsg = "Les mots de passe ne correspondent pas";
      this.showAlert = true;
      return;
    }
    if(this.checkPwd(this.passwordForm.value.newPwd) != 5){
      this.alertMsg = "Le mot de passe doit contenir au moins une lettre majuscule, une lettre minuscule, un chiffre et un caractère spécial.";
      this.showAlert = true;
      return;
    }
    const pwdDTO: PasswordDTO = new PasswordDTO(this.passwordForm.value.oldPwd, this.passwordForm.value.newPwd);
    if (this.isAttemp) {
      this.isAttemp = false;
      this.editPassword(pwdDTO);
    } else {
      this.alertMsg = "Etes vous sûr de modifier les informations de votre profil ?";
      this.isAttemp = true;
      this.showAlert = true;
    }

  }


  async editPassword(pwdDTO: PasswordDTO) {
    try {
      let response = await lastValueFrom(this.authService.updatePassword(pwdDTO));
      this.modalService.closeModal(response);
    } catch (error: any) {
      if (error.error.status != 500) {
        this.alertMsg = error.error.message;
      } else {
        this.alertMsg = DEFAULT_ERROR_MSG;
      }
      this.showAlert = true;
    }
  }

  private checkPwd(pwd: string): number {
    let point = 0;
    let arrayTest = [/[0-9]/, /[a-z]/, /[A-Z]/, /[^0-9a-zA-Z]/];
    arrayTest.forEach((item) => {
        if (item.test(pwd)) {
            point += 1;
        }
    });
    if(point == 4 && pwd.length >= 8){
      point++
    }
    
    return point;
  }

}
