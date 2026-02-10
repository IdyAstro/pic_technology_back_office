import { Component, OnInit } from '@angular/core';
import { ModalService } from '../../../shared/services/modal.service';
import { Produits } from '../produits';
import { AddOrEditProduitComponent } from '../add-or-edit-produit/add-or-edit-produit.component';
import { lastValueFrom } from 'rxjs';
import { ProduitsService } from '../produits.service';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';
import { DetailProduitComponent } from '../detail-produit/detail-produit.component';

@Component({
  selector: 'app-produit-list',
  imports: [CommonModule],
  templateUrl: './produit-list.component.html',
  styleUrl: './produit-list.component.css'
})
export class ProduitListComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected produitList: Produits[] = [];
  protected imgUrl:string = `${environment.apiUrl}/public/produits/img/`

  constructor(private modalService: ModalService, private produitService: ProduitsService) { }

  ngOnInit(): void {
    this.getAllProduit();
  }

  openAddOrEditModal(produit?: Produits) {
    this.modalService.openModal(AddOrEditProduitComponent, { title: `${produit ? 'Modification' : 'Ajout'} de produit`, data: { produit: produit } }).subscribe(result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.getAllProduit();
      }
    });
  }

  openDetailModal(produit: Produits) {
    this.modalService.openModal(DetailProduitComponent, { title: "Produit détail", data: { produit: produit } }).subscribe();
  }

  async getAllProduit(): Promise<void> {
      try {
        let response = await lastValueFrom(this.produitService.getAllproduits());
        this.isError = false;
        this.produitList = response.data;
      } catch (e) {
        this.isError = true;
        this.alertMsg = DEFAULT_ERROR_MSG;
        this.delayAlert();
      }
    }

  async deleteServices(idProduit: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cet produit ?`
    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' }).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response = await lastValueFrom(this.produitService.deleteproduits(idProduit));
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.getAllProduit();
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

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

}
