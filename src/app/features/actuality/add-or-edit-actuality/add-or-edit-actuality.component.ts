import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Actuality } from '../actuality.model';
import { ActualityService } from '../actuality.service';
import { ResponseWrapper } from '../../../core/models/response-wrapper';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';

@Component({
  selector: 'app-add-or-edit-actuality',
  templateUrl: './add-or-edit-actuality.component.html',
  styleUrls: ['./add-or-edit-actuality.component.css'],
  imports: [ReactiveFormsModule, CommonModule, RouterLink]
})
export class AddOrEditActualityComponent implements OnInit {

  // Formulaire
  actualityForm!: FormGroup;
  public imageLocalUrl = "'https://backend.pic-technology.net'";

  // Alertes
  showAlert: boolean = false;
  alertMsg: string = "";
  isAttemp: boolean = false;  

  // Mode édition
  isEditMode: boolean = false;
  actuality?: Actuality;

  // Image
  selectedImageFile?: File;
  imagePreview?: string;

  constructor(
    private fb: FormBuilder,
    private actualityService: ActualityService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.loadActuality(+id);
    } else {
      this.buildForm();
    }
  }

  buildForm(): void {
    this.actualityForm = this.fb.group({
      nom: [this.actuality?.nom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      content: [this.actuality?.content ?? '', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
      image: [null]
    });
  }

  loadActuality(id: number): void {
    this.actualityService.getActualityById(id).subscribe({
      next: (res: ResponseWrapper) => {
        this.actuality = res.data;
        this.buildForm();

        // Aperçu de l'image existante
        if (this.actuality?.imageUrl) {
          this.imagePreview = this.imageLocalUrl + this.actuality.imageUrl;
        }
      },
      error: () => {
        this.alertMsg = DEFAULT_ERROR_MSG;
        this.showAlert = true;
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedImageFile = event.target.files[0];

    if (this.selectedImageFile) {
      this.imagePreview = URL.createObjectURL(this.selectedImageFile);
    }
  }

  submitForm() {
    if (this.actualityForm.invalid) {
      this.isAttemp = true; // <-- pour afficher l'alerte de confirmation
      return;
    }

    const formData = new FormData();
    formData.append("actuality", new Blob([JSON.stringify({
      nom: this.actualityForm.value.nom,
      content: this.actualityForm.value.content
    })], { type: "application/json" }));

    if (this.selectedImageFile) {
      formData.append("image", this.selectedImageFile);
    }

    if (this.isEditMode) {
      this.actualityService.updateActuality(formData, this.actuality!.id!).subscribe({
        next: () => this.router.navigate(['/actuality']),
        error: err => this.handleError(err)
      });
    } else {
      this.actualityService.addActuality(formData).subscribe({
        next: () => this.router.navigate(['/actuality']),
        error: err => this.handleError(err)
      });
    }
  }

  handleError(error: any) {
    this.alertMsg = error.error?.message || DEFAULT_ERROR_MSG;
    this.showAlert = true;
  }
}
