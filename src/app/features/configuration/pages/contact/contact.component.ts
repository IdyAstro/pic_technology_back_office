import { Component, OnInit } from '@angular/core';
import { GlobalService } from '../../../../shared/services/global.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from './contact.service';
import { ResponseWrapper } from '../../../../core/models/response-wrapper';
import { lastValueFrom } from 'rxjs';
import { Contact } from './contact';
import { DEFAULT_ERROR_MSG } from '../../../../shared/app.constante';
import { ModalService } from '../../../../shared/services/modal.service';
import { ReseauSocial } from './reseau-social';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected contactForm!: FormGroup;
  protected socialForm!: FormGroup;
  protected reseauSocialList: ReseauSocial[] = [];
  protected reseauSocialToEdit?: ReseauSocial;
  private contact!: Contact;

  constructor(private fb: FormBuilder, 
              private globalService: GlobalService, 
              private contactService: ContactService, 
              private modalService: ModalService) { }

  ngOnInit(): void {
    this.getContact();
    this.getReseauSocial();
    this.contactForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.minLength(13), Validators.maxLength]],
      fix: ['', [Validators.required, Validators.minLength(13), Validators.maxLength]],
      slogan: ['', [Validators.required, Validators.minLength(13), Validators.maxLength]],
      description: ['', [Validators.required, Validators.minLength(13), Validators.maxLength]],
      adresse: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(250)]],
      propos: ['', [Validators.required, Validators.minLength(2)]]
    });
    this.socialForm = this.fb.group({
      icon: ['', [Validators.required]],
      lien: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(250)]]
    });
    this.globalService.isConfigurationPath.next({ iTis: true, title: 'Contacts' });
  }

  async getContact(): Promise<void> {
    try {
      let response: ResponseWrapper = await lastValueFrom(this.contactService.getContact());
      this.contact = response.data;
      this.contactForm.setValue({
        email: this.contact.email,
        telephone: this.contact.telephone,
        adresse: this.contact.adresse,
        propos: this.contact.propos,
        fix: this.contact.fix,
        slogan: this.contact.slogan,
        description: this.contact.description
      })
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  async getReseauSocial(): Promise<void> {
    try {
      let response: ResponseWrapper = await lastValueFrom(this.contactService.getAllReseauSocial());
      this.reseauSocialList = response.data;
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  submitContactForm(): void {
    const message = `Voulez vous vraiment modifier les informations des contacts du site ?`
    this.modalService.openConfirmModal(message).subscribe(async (action) => {
      if (action == 'confirm') {
        const contactEditValue: Contact = { id: this.contact.id, ...this.contactForm.value }
        try {
          let response: ResponseWrapper = await lastValueFrom(this.contactService.updateContact(contactEditValue));
          this.isError = false;
          this.alertMsg = response.message;
          this.contact = response.data;
          this.delayAlert();
          this.resetContactForm();
        } catch (error: any) {
          this.isError = true;
          this.alertMsg = DEFAULT_ERROR_MSG;
          this.delayAlert();
        }
      }
    });
  }

  submitSocialForm(): void {
    const reseauSocial: ReseauSocial = new ReseauSocial(null, this.socialForm.value.icon, this.socialForm.value.lien);
    this.addOrEditReseauSocial(reseauSocial);
  }

  addOrEditReseauSocial(reseauSocial: ReseauSocial) {
    const message = `Voulez vous vraiment ${this.reseauSocialToEdit ? 'modifier' : 'ajouter'} cet lien de reseau social ?`
    this.modalService.openConfirmModal(message).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response: ResponseWrapper;
          if (this.reseauSocialToEdit) {
            response = await lastValueFrom(this.contactService.updateReseauSocial(reseauSocial))
          } else {
            response = await lastValueFrom(this.contactService.addReseauSocial(reseauSocial))
          }
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.resetSocialForm();
          this.getReseauSocial();
        } catch (error: any) {
          this.isError = true;
          if (error.error.status == 409 || error.error.status == 404) {
            this.alertMsg = error.error.message;
            this.delayAlert();
          } else {
            this.alertMsg = DEFAULT_ERROR_MSG;
            this.delayAlert();
          }
        }
      }
    });
  }

  async deleteReseauSocial(idReseauSocial: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cet lien de réseau social ?`
    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' }).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response = await lastValueFrom(this.contactService.deleteReseauSocial(idReseauSocial));
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.getReseauSocial();
        } catch (error: any) {
          this.isError = true;
          if (error.error.status == 409 || error.error.status == 404) {
            this.alertMsg = error.error.message;
            this.delayAlert();
          } else {
            this.alertMsg = DEFAULT_ERROR_MSG;
            this.delayAlert();
          }
        }
      }
    });
  }

  resetContactForm(): void {
    this.contactForm.reset({
      email: this.contact.email,
      telephone: this.contact.telephone,
      adresse: this.contact.adresse,
      propos: this.contact.propos
    });
  }

  resetSocialForm(): void {
    this.socialForm.reset({icon: ''});
    this.reseauSocialToEdit = undefined;
  }

  selectReseauSocialToEdit(reseauSocial: ReseauSocial) {
    this.reseauSocialToEdit = reseauSocial;
    this.socialForm.setValue({
      icon: reseauSocial.icon,
      lien: reseauSocial.url
    });
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

}
