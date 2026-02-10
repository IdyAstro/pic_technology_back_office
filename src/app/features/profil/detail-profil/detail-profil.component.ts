import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Administrateur } from '../../../core/models/administrateur';
import { ModalService } from '../../../shared/services/modal.service';
import { AuthService } from '../../../core/auth/auth.service';
import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';

@Component({
  selector: 'app-detail-profil',
  imports: [ReactiveFormsModule],
  templateUrl: './detail-profil.component.html',
  styleUrl: './detail-profil.component.css'
})
export class DetailProfilComponent implements OnInit {

  protected adminForm!: FormGroup;
  protected isAttemp: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected admin!: Administrateur;

  constructor(private fb: FormBuilder, private modalService: ModalService, private authService: AuthService) { }

  ngOnInit(): void {
    this.admin = this.modalService.modalData().administrateur;
    this.adminForm = this.fb.group({
      nom: [this.admin?.nom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      prenom: [this.admin?.prenom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      email: [this.admin?.email ?? '', [Validators.required, Validators.email]]
    });
  }

  submitForm() {
    this.showAlert = false;
    const admin: Administrateur = new Administrateur(this.adminForm.value.nom, this.adminForm.value.prenom, this.adminForm.value.email);
    if (this.isAttemp) {
      this.isAttemp = false;
      this.editProfil(admin);
    } else {
      this.alertMsg = "Etes vous sûr de modifier les informations de votre profil ?";
      this.isAttemp = true;
      this.showAlert = true;
    }

  }


  async editProfil(admin: Administrateur) {
    try {
      let response = await lastValueFrom(this.authService.updateAdministrateur(admin));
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

}
