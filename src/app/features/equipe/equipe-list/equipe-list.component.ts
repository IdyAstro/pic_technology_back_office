import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { lastValueFrom } from 'rxjs';

import { ModalService } from '../../../shared/services/modal.service';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';

import { Equipe } from '../equipe.model';

import { AddOrEditEquipeComponent } from '../add-or-edit-equipe/add-or-edit-equipe.component';
import { EquipeService } from '../equipe.service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-equipe-list',
  imports: [CommonModule],
  templateUrl: './equipe-list.component.html',
  styleUrls: ['./equipe-list.component.css']
})
export class EquipeListComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected equipeList: Equipe[] = [];
  public imageLocalUrl = "'https://backend.pic-technology.net'";

  constructor(
    private modalService: ModalService,
    private equipeService: EquipeService,
    private route : Router
  ) {}

  ngOnInit(): void {
    this.getAllEquipes();
  }

  openAddOrEditModal(equipe?: Equipe) {
    this.modalService.openModal(AddOrEditEquipeComponent, {
      title: `${equipe ? 'Modification' : 'Ajout'} d'un membre`,
      data: { equipe: equipe }
    }).subscribe(result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.getAllEquipes();
      }
    });
  }
  goToAdd(){
    this.route.navigate(['/equipe/add']);
  }
  goToEdit(equipe:Equipe){
    this.route.navigate(['/equipe/edit/' , equipe.id]);
  }

  goToDetails(equipe:Equipe){
    this.route.navigate(['/equipe/details/',equipe.id])
  }
  openDetailModal(equipe: Equipe) {
    this.modalService.openModal(AddOrEditEquipeComponent, {
      title: "Détail équipe",
      data: { equipe: equipe }
    }).subscribe();
  }

  async getAllEquipes(): Promise<void> {
    try {
      let response: any = await lastValueFrom(this.equipeService.getAllEquipes());
      this.isError = false;
      this.equipeList = response.data;
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  async deleteEquipe(idEquipe: number) {
    this.showAlert = false;
    const message = `Voulez-vous vraiment supprimer ce membre ?`;

    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' })
      .subscribe(async action => {
        if (action === 'confirm') {
          try {
            let response: any = await lastValueFrom(this.equipeService.deleteEquipe(idEquipe));
            this.isError = false;
            this.alertMsg = response.message;
            this.delayAlert();
            this.getAllEquipes();
          } catch (error: any) {
            this.isError = true;

            if (error.error.status === 409 || error.error.status === 404) {
              this.alertMsg = error.error.message;
            } else {
              this.alertMsg = DEFAULT_ERROR_MSG;
            }

            this.delayAlert();
          }
        }
      });
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }
}
