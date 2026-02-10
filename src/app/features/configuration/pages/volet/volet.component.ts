import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VoletService } from './volet.service';
import { Volet } from './volet';
import { DEFAULT_ERROR_MSG } from '../../../../shared/app.constante';
import { lastValueFrom } from 'rxjs';
import { ResponseWrapper } from '../../../../core/models/response-wrapper';
import { ModalService } from '../../../../shared/services/modal.service';
import { GlobalService } from '../../../../shared/services/global.service';

@Component({
  selector: 'app-volet',
  imports: [ReactiveFormsModule],
  templateUrl: './volet.component.html',
  styleUrl: './volet.component.css'
})
export class VoletComponent implements OnInit {

  protected voletForm!: FormGroup;
  protected voletToEdit?: Volet;
  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected voletList: Volet[] = [];

  constructor(private fb: FormBuilder, private voletService: VoletService, private modalService: ModalService, private globalService: GlobalService) { }

  ngOnInit(): void {
    this.voletForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]]
    });
    this.getVoletList();
    this.globalService.isConfigurationPath.next({ iTis: true, title: 'Volet' });
  }

  async getVoletList(): Promise<void> {
    try {
      let response = await lastValueFrom(this.voletService.getAllVolet());
      this.isError = false;
      this.voletList = response.data;
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  submitForm() {
    this.showAlert = false;
    const volet = new Volet(this.voletToEdit?.id ?? null, this.voletForm.value.titre);
    this.addOrEditVolet(volet);
  }

  async addOrEditVolet(volet: Volet) {
    const message = `Voulez vous vraiment ${this.voletToEdit ? 'modifier' : 'ajouter'} cet volet ?`
    this.modalService.openConfirmModal(message).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response: ResponseWrapper;
          if (this.voletToEdit) {
            response = await lastValueFrom(this.voletService.updateVolet(volet))
          } else {
            response = await lastValueFrom(this.voletService.addVolet(volet))
          }
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.resetForm();
          this.getVoletList();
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

  async deleteVolet(idVolet: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cet volet ?`
    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' }).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response = await lastValueFrom(this.voletService.deleteVolet(idVolet));
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.getVoletList();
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

  selectVoletToEdit(volet: Volet) {
    this.voletToEdit = volet;
    this.voletForm.get("titre")?.patchValue(volet.titre)
  }

  resetForm(): void {
    this.voletForm.reset();
    this.voletToEdit = undefined;
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

}
