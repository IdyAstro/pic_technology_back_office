import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Produits } from '../produits';
import { ProduitsService } from '../produits.service';
import { ModalService } from '../../../shared/services/modal.service';
import { ResponseWrapper } from '../../../core/models/response-wrapper';
import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-add-or-edit-produit',
  imports: [ReactiveFormsModule],
  templateUrl: './add-or-edit-produit.component.html',
  styleUrl: './add-or-edit-produit.component.css'
})
export class AddOrEditProduitComponent implements OnInit {

  protected produitForm!: FormGroup;
  protected isAttemp: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected produit?: Produits;
  protected selectedFile: File | null = null;
  protected imgSrc?: string | ArrayBuffer | null;

  constructor(private fb: FormBuilder, private produitsService: ProduitsService, private modalService: ModalService) { }

  ngOnInit(): void {
    this.produit = this.modalService.modalData().produit;
    if(this.produit){
      this.imgSrc = `${environment.apiUrl}/produits/img/${this.produit.photoUrl}`;
    }
    this.produitForm = this.fb.group({
      nom: [this.produit?.nom ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      url: [this.produit?.url ?? '', [Validators.required, Validators.pattern('^(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})([/\\w .-]*)*\\/?$')]],
      description: [this.produit?.description ?? '', [Validators.required, Validators.minLength(3)]]
    });
  }

  submitForm() {
    if (!this.selectedFile && !this.imgSrc) {
      this.alertMsg = "Veuillez selectionner une image";
      this.showAlert = true;
      return
    }
    this.showAlert = false;
    const produit: Produits = new Produits(this.produit?.id ?? null, this.produitForm.value.nom, this.produitForm.value.url, this.produitForm.value.description);
    const formData = new FormData();
    formData.append("produit", JSON.stringify(produit));
    formData.append("file", this.selectedFile!);
    if (this.isAttemp) {
      this.isAttemp = false;
      this.addOrEditCategorie(formData);
    } else {
      this.alertMsg = this.produit ? "Vous êtes sur le point de modifier cet produit" : "Vous êtes sur le point d'ajouter un produit";
      this.isAttemp = true;
      this.showAlert = true;
    }
  }

  async addOrEditCategorie(produitFormData: FormData) {
    try {
      let response: ResponseWrapper;
      if (this.produit) {
        response = await lastValueFrom(this.produitsService.updateproduits(produitFormData));
      } else {
        response = await lastValueFrom(this.produitsService.addproduits(produitFormData));
      }
      this.modalService.closeModal(response);
    } catch (error: any) {
      if (error.error.status == 409 || error.error.status == 404) {
        this.alertMsg = error.error.message;
      } else {
        this.alertMsg = DEFAULT_ERROR_MSG;
      }
      this.showAlert = true;
    }
  }

  pickImg() {
    document.getElementById("file")?.click();
  }

  changeFile(event: any) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imgSrc = e.target?.result;
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  }

}
