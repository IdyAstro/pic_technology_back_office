import { Component, inject, OnInit } from '@angular/core';

import { ModalService } from '../../../shared/services/modal.service';
import { CommonModule } from '@angular/common';
import { AddOrEditActualityComponent } from '../add-or-edit-actuality/add-or-edit-actuality.component';

import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { Actuality } from '../actuality.model';
import { ActualityService } from '../actuality.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-actuality-list',
  imports: [CommonModule],
  templateUrl: './actuality-list.component.html',
  styleUrls: ['./actuality-list.component.css']
})
export class ActualityListComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  public imageLocalUrl = "'https://backend.pic-technology.net'";
  protected actualityList: Actuality[] = [];
  private route = inject(Router);

  constructor(private modalService: ModalService, private actualityService: ActualityService) { }

  ngOnInit(): void {
    //this.getAllActualities();

    this.loadActualities();
  }

  page: number = 0;
  size: number = 6;
  totalPages: number = 0;


  pagesArray: number[] = [];

  goToAdd() {
  this.route.navigate(['/actuality/add']);
}

goToEdit(actuality: Actuality) {
  this.route.navigate(['/actuality/edit', actuality.id]);
}
goToDetails(actuality:Actuality){
  this.route.navigate(['/actuality/details/',actuality.id]);
}

loadActualities(): void {
  this.actualityService.getAllActualities(this.page, this.size).subscribe({
    next: (res: any) => {
      this.actualityList = res.data.content ;
      this.totalPages = res.data.totalPages;

      
      this.pagesArray = Array(this.totalPages).fill(0).map((_, i) => i);
    },
    error: err => console.error(err)
  });
}

  

  openDetailModal(actuality: Actuality) {
    this.modalService.openModal(AddOrEditActualityComponent, {
      title: "Actualité détail",
      data: { actuality: actuality }
    }).subscribe();
  }

  async getAllActualities(): Promise<void> {
    try {
      let response = await lastValueFrom(this.actualityService.getAllActualities());
      this.isError = false;
      this.actualityList = response.data;
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  async deleteActuality(idActuality: number) {
  this.showAlert = false;
  const message = `Voulez-vous vraiment supprimer cette actualité ?`;

  this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' })
    .subscribe(async (action) => {
      if (action === 'confirm') {
        try {
          let response = await lastValueFrom(
            this.actualityService.deleteActuality(idActuality)
          );

          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();

          // 🔥 AJUSTEMENT DE PAGE
          if (this.actualityList.length === 1 && this.page > 0) {
            this.page--; // on revient à la page précédente
          }

          // ✅ Recharger correctement
          this.loadActualities();

        } catch (error: any) {
          this.isError = true;
          this.alertMsg =
            error.error?.status === 409 || error.error?.status === 404
              ? error.error.message
              : DEFAULT_ERROR_MSG;
          this.delayAlert();
        }
      }
    });
}

  changePage(pageIndex: number): void {
  if (pageIndex >= 0 && pageIndex < this.totalPages) {
    this.page = pageIndex;
    this.loadActualities();
  }
}


  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  trackById(index: number, item: any) {
  return item.id;
}

}
