import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ServicesService } from '../services.service';
import { ModalService } from '../../../shared/services/modal.service';
import { CategorieService } from '../../configuration/pages/categorie/categorie.service';
import { Volet } from '../../configuration/pages/volet/volet';
import { Categorie } from '../../configuration/pages/categorie/categorie';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { lastValueFrom } from 'rxjs';
import { ResponseWrapper } from '../../../core/models/response-wrapper';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-or-edit-service',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-or-edit-service.component.html',
  styleUrls: ['./add-or-edit-service.component.css']
})
export class AddOrEditServiceComponent implements OnInit {

  servicesForm!: FormGroup;
  voletList: (Volet | undefined)[] = [];
  categorieList: Categorie[] = [];
  private iniCategorieList: Categorie[] = [];
  isAttemp: boolean = false;
  showAlert: boolean = false;
  alertMsg: string = "";
  services?: any;
  previewUrl: string | ArrayBuffer | null = null;
  fileError: string | null = null;

  constructor(
    private fb: FormBuilder,
    private categorieService: CategorieService,
    private servicesService: ServicesService,
    private modalService: ModalService
  ) { }

  ngOnInit(): void {
    this.services = this.modalService.modalData()?.services;

    this.servicesForm = this.fb.group({
      nom: [this.services?.nom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(5000)]],
      volet: [this.services?.categorie?.volet ?? null, [Validators.required]],
      categorie: [this.services?.categorie ?? null, [Validators.required]],
      photoUrl: [null]
    });

    if (this.services?.photoUrl) {
      this.previewUrl = this.services.photoUrl;
    }

    this.categorieService.getAllCategorie().subscribe({
      next: result => {
        this.iniCategorieList = result.data;
        this.voletList = this.iniCategorieList
          .flatMap(cat => cat.volet)
          .filter((obj, index, self) => index === self.findIndex(o => o?.id === obj?.id));

        if (this.services) {
          this.refreshCategorieList(this.services.categorie?.volet!);
        }
      },
      error: error => {
        this.alertMsg = DEFAULT_ERROR_MSG;
        this.showAlert = true;
      }
    });
  }

  // --- Upload image ---
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.fileError = "Veuillez sélectionner un fichier image valide.";
      this.previewUrl = null;
      this.servicesForm.patchValue({ photoUrl: null });
      return;
    }

    if (file.size > 5 * 1024 * 1024) { 
      this.fileError = "L'image est trop volumineuse (max 5MB).";
      this.previewUrl = null;
      this.servicesForm.patchValue({ photoUrl: null });
      return;
    }

    this.fileError = null;
    this.servicesForm.patchValue({ photoUrl: file });

    const reader = new FileReader();
    reader.onload = () => this.previewUrl = reader.result;
    reader.readAsDataURL(file);
  }

  // --- Submit form ---
submitForm() {
  this.showAlert = false;

  if (!this.isAttemp) {
    this.alertMsg = this.services 
      ? "Vous êtes sur le point de modifier ce service"
      : "Vous êtes sur le point d'ajouter un service";
    this.isAttemp = true;
    this.showAlert = true;
    return;
  }

  const serviceObj = {
    id: this.services?.id ?? null,
    nom: this.servicesForm.value.nom,
    categorie: { id: this.servicesForm.value.categorie.id }
  };

  const formData = new FormData();
  // 🔹 créer un Blob pour le JSON avec type correct
  const serviceJson = new Blob([JSON.stringify(serviceObj)], { type: 'application/json' });
  formData.append('service', serviceJson);

  if (this.servicesForm.value.photoUrl) {
    formData.append('image', this.servicesForm.value.photoUrl);
  }

  this.addOrEditService(formData);
}


  async addOrEditService(formData: FormData) {
    try {
      let response: ResponseWrapper;
      if (this.services) {
        response = await lastValueFrom(this.servicesService.updateServices(formData));
      } else {
        response = await lastValueFrom(this.servicesService.addServices(formData));
      }
      this.modalService.closeModal(response);
    } catch (error: any) {
      this.alertMsg = error.error?.message ?? DEFAULT_ERROR_MSG;
      this.showAlert = true;
    }
  }

  compareCategorie(o1: Categorie | Volet, o2: Categorie | Volet): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  refreshCategorieList(volet: Volet){
    this.categorieList = this.iniCategorieList.filter(cat => cat.volet?.id === volet.id);
  }
}
