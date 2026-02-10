import { Component, OnInit } from '@angular/core';
import { Services } from '../services';
import { ServicesService } from '../services.service';
import { ModalService } from '../../../shared/services/modal.service';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { AddOrEditServiceComponent } from '../add-or-edit-service/add-or-edit-service.component';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.css'
})
export class ServiceListComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected servicesList: Services[] = [];

  // 🔹 Pagination
  protected currentPage: number = 1;
  protected pageSize: number = 5; // nombre d’éléments par page

  constructor(
    private modalService: ModalService,
    private servicesService: ServicesService
  ) {}

  ngOnInit(): void {
    this.getAllServices();
  }

  async getAllServices(): Promise<void> {
    try {
      let response = await lastValueFrom(this.servicesService.getAllServices());
      this.isError = false;
      this.servicesList = response.data;
      this.currentPage = 1; // reset page après chargement
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  // 🔹 Liste paginée
  get paginatedServices(): Services[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.servicesList.slice(start, end);
  }

  // 🔹 Nombre total de pages
  get totalPages(): number {
    return Math.ceil(this.servicesList.length / this.pageSize);
  }

  // 🔹 Changement de page
  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  openAddOrEditModal(services?: Services) {
    this.modalService.openModal(
      AddOrEditServiceComponent,
      { title: `${services ? 'Modification' : 'Ajout'} de catégorie`, data: { services } }
    ).subscribe(result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.getAllServices();
      }
    });
  }

  async deleteServices(idServices: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cet service ?`;

    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' })
      .subscribe(async (action) => {
        if (action == 'confirm') {
          try {
            let response = await lastValueFrom(this.servicesService.deleteServices(idServices));
            this.isError = false;
            this.alertMsg = response.message;
            this.delayAlert();
            this.getAllServices();
          } catch (error: any) {
            this.isError = true;
            this.alertMsg =
              error.error.status == 409 || error.error.status == 404
                ? error.error.message
                : DEFAULT_ERROR_MSG;
            this.delayAlert();
          }
        }
      });
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  trackById(index: number, item: Services) {
    return item.id;
  }
}
