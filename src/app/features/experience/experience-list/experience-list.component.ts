import { Component, OnInit } from '@angular/core';
import { Experience } from '../experience';
import { ExperienceService } from '../experience.service';
import { ModalService } from '../../../shared/services/modal.service';
import { CommonModule } from '@angular/common';
import { AddOrEditExperienceComponent } from '../add-or-edit-experience/add-or-edit-experience.component';
import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';
import { DetailExperienceComponent } from '../detail-experience/detail-experience.component';

@Component({
  selector: 'app-experience-list',
  imports: [CommonModule],
  templateUrl: './experience-list.component.html',
  styleUrl: './experience-list.component.css'
})
export class ExperienceListComponent implements OnInit {

  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected experienceList: Experience[] = [];

  constructor(private modalService: ModalService, private experienceService: ExperienceService) { }

  ngOnInit(): void {
    this.getAllExperience();
  }

  openAddOrEditModal(experience?: Experience) {
    this.modalService.openModal(AddOrEditExperienceComponent, { title: `${experience ? 'Modification' : 'Ajout'} d'experience`, data: { experience: experience } }).subscribe(result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.getAllExperience();
      }
    });
  }

  openDetailModal(experience: Experience) {
    this.modalService.openModal(DetailExperienceComponent, { title: "Experience détail", data: { experience: experience } }).subscribe();
  }

  async getAllExperience(): Promise<void> {
    try {
      let response = await lastValueFrom(this.experienceService.getAllExperience());
      this.isError = false;
      this.experienceList = response.data;
    } catch (e) {
      this.isError = true;
      this.alertMsg = DEFAULT_ERROR_MSG;
      this.delayAlert();
    }
  }

  async deleteServices(idExperience: number) {
    this.showAlert = false;
    const message = `Voulez vous vraiment supprimer cette experience ?`
    this.modalService.openConfirmModal(message, { confimBtnColor: 'danger' }).subscribe(async (action) => {
      if (action == 'confirm') {
        try {
          let response = await lastValueFrom(this.experienceService.deleteExperience(idExperience));
          this.isError = false;
          this.alertMsg = response.message;
          this.delayAlert();
          this.getAllExperience();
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
