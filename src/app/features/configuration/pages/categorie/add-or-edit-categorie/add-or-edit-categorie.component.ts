import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategorieService } from '../categorie.service';
import { VoletService } from '../../volet/volet.service';
import { Volet } from '../../volet/volet';
import { ModalService } from '../../../../../shared/services/modal.service';
import { DEFAULT_ERROR_MSG } from '../../../../../shared/app.constante';
import { Categorie } from '../categorie';
import { ResponseWrapper } from '../../../../../core/models/response-wrapper';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-add-or-edit-categorie',
  imports: [ReactiveFormsModule],
  templateUrl: './add-or-edit-categorie.component.html',
  styleUrl: './add-or-edit-categorie.component.css'
})
export class AddOrEditCategorieComponent implements OnInit {

  protected categorieForm!: FormGroup;
  protected voletList: Volet[] = [];
  protected isAttemp: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected categorie?: Categorie;

  constructor(
    private fb: FormBuilder,
    private categorieService: CategorieService,
    private voletService: VoletService,
    private modalService: ModalService
  ) { }

  ngOnInit(): void {
    this.categorie = this.modalService.modalData().categorie;
    this.categorieForm = this.fb.group({
      titre: [this.categorie?.titre ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      volet: [this.categorie?.volet ?? null, [Validators.required]]
    });
    this.voletService.getAllVolet().subscribe({
      next: result => {
        this.voletList = result.data;
      },
      error: error => {
        this.alertMsg = DEFAULT_ERROR_MSG;
        this.showAlert = true;
      }
    })
  }

  submitForm() {
    this.showAlert = false;
    const categorie: Categorie = new Categorie(this.categorie?.id ?? null, this.categorieForm.value.titre, this.categorieForm.value.volet);
    if(this.isAttemp){
      this.isAttemp = false;
      this.addOrEditCategorie(categorie);
    }else{
      this.alertMsg = this.categorie ? "Vous êtes sur le point de modifier cette catégorie" : "Vous êtes sur le point d'ajouter une catégorie";
      this.isAttemp = true;
      this.showAlert = true;
    }
    
  }

  async addOrEditCategorie(categorie: Categorie) {
    try {
      let response: ResponseWrapper;
      if(this.categorie){
        response = await lastValueFrom(this.categorieService.updateCategorie(categorie));
      }else{
        response = await lastValueFrom(this.categorieService.addCategorie(categorie));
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

  compareCategorie(c1: Categorie, c2: Categorie): boolean {
    return c1 && c2 ? c1.id === c2.id : c1 === c2;
  }
}
