import { Component, OnInit } from '@angular/core';
import { GlobalService } from '../../../../shared/services/global.service';
import { Categorie } from './categorie';
import { ModalService } from '../../../../shared/services/modal.service';
import { AddOrEditCategorieComponent } from './add-or-edit-categorie/add-or-edit-categorie.component';
import { CategorieService } from './categorie.service';
import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../../shared/app.constante';

@Component({
  selector: 'app-categorie',
  imports: [],
  templateUrl: './categorie.component.html',
  styleUrl: './categorie.component.css'
})
export class CategorieComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected categorieList: Categorie[] = [];
  // Pagination
page: number = 1;
pageSize: number = 5;
totalPages: number = 0;


  constructor(private globalService: GlobalService, private modalService: ModalService, private categorieService: CategorieService) { }

  ngOnInit(): void {
    this.globalService.isConfigurationPath.next({ iTis: true, title: 'Categorie' });
    this.getAllCategorie();
  }

async getAllCategorie(): Promise<void> {
  try {
    let response = await lastValueFrom(this.categorieService.getAllCategorie());
    this.isError = false;
    this.categorieList = response.data;

    this.page = 1; // reset page
    this.totalPages = Math.ceil(this.categorieList.length / this.pageSize);

  } catch (e) {
    this.isError = true;
    this.alertMsg = DEFAULT_ERROR_MSG;
    this.delayAlert();
  }
}


  openAddOrEditModal(categorie?: Categorie) {
    this.modalService.openModal(AddOrEditCategorieComponent, { title: `${categorie ? 'Modification' : 'Ajout'} de catégorie`, data: { categorie: categorie } }).subscribe(result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.getAllCategorie();
      }
    });
  }

  async deleteCategorie(idCategorie: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cette catégorie ?`
    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' }).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response = await lastValueFrom(this.categorieService.deleteCatrgorie(idCategorie));
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          if (this.categorieList.length === 1 && this.page > 1)
             {
                  this.page--;
              }
          this.getAllCategorie();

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
    setTimeout(()=> this.showAlert = false, 3000);
  }

  get paginatedCategories(): Categorie[] {
  const start = (this.page - 1) * this.pageSize;
  const end = start + this.pageSize;
  return this.categorieList.slice(start, end);
}

get pagesArray(): number[] {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

changePage(page: number): void {
  if (page >= 1 && page <= this.totalPages) {
    this.page = page;
  }
}


}
