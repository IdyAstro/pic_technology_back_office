import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { lastValueFrom } from 'rxjs';

import { Equipe } from '../equipe.model';
import { EquipeService } from '../equipe.service.service';
import { ResponseWrapper } from '../../../core/models/response-wrapper';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';

@Component({
  selector: 'app-add-or-edit-equipe',
  templateUrl: './add-or-edit-equipe.component.html',
  styleUrls: ['./add-or-edit-equipe.component.css'],
  imports: [ReactiveFormsModule, CommonModule, RouterLink]
})
export class AddOrEditEquipeComponent implements OnInit {

  equipeForm!: FormGroup;
  showAlert: boolean = false;
  alertMsg: string = "";
  isAttemp: boolean = false;
  public imageLocalUrl = "'https://backend.pic-technology.net'";

  isEditMode: boolean = false;
  equipe?: Equipe;
  imagePreview?: string;
  selectedPhotoFile?: File;

  constructor(
    private fb: FormBuilder,
    private equipeService: EquipeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.loadEquipe(+id);
    } else {
      this.buildForm();
    }
  }

  buildForm(): void {
    this.equipeForm = this.fb.group({
      nom: [this.equipe?.nom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      poste: [this.equipe?.poste ?? '', [Validators.required, Validators.minLength(2), Validators.maxLength(200)]],
      description: [this.equipe?.description ?? '', [Validators.required, Validators.minLength(10)]],
      photo: [null] // upload
    });
  }

  loadEquipe(id: number): void {
    this.equipeService.getEquipeById(id).subscribe({
      next: (res: ResponseWrapper) => {
        this.equipe = res.data;
        this.buildForm();

        // Aperçu de la photo existante
        if (this.equipe?.photo) {
          this.selectedPhotoFile = undefined; // pas besoin de reset file
        }
      },
      error: () => {
        this.alertMsg = DEFAULT_ERROR_MSG;
        this.showAlert = true;
      }
    });
  }

  onFileSelected(event: any) {
  this.selectedPhotoFile = event.target.files[0];

  if (this.selectedPhotoFile) {
    // Génère l'URL pour l'aperçu
    this.imagePreview = URL.createObjectURL(this.selectedPhotoFile);
  }
}


  submitForm() {
    if (this.equipeForm.invalid) {
      this.isAttemp = true;
      return;
    }

    const equipeData: Equipe = {
      id: this.equipe?.id ?? null,
      nom: this.equipeForm.value.nom,
      poste: this.equipeForm.value.poste,
      description: this.equipeForm.value.description,
      photo: this.equipe?.photo ?? null,
      createdAt: this.equipe?.createdAt ?? ""
    };

    this.addOrEditEquipe(equipeData);
  }

  async addOrEditEquipe(equipe: Equipe) {
    try {
      const formData = new FormData();
      formData.append("equipe", new Blob([JSON.stringify(equipe)], { type: "application/json" }));

      if (this.selectedPhotoFile) {
        formData.append("photo", this.selectedPhotoFile);
      }

      if (this.isEditMode) {
        await lastValueFrom(this.equipeService.updateEquipe(formData, this.equipe!.id!));
      } else {
        await lastValueFrom(this.equipeService.addEquipe(formData));
      }

      // Après ajout ou modification, redirection vers la liste
      this.router.navigate(['/equipe']);

    } catch (error: any) {
      this.alertMsg = error.error?.message || DEFAULT_ERROR_MSG;
      this.showAlert = true;
    }
  }
}
