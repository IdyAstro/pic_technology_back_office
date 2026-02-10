import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Experience } from '../experience';
import { ModalService } from '../../../shared/services/modal.service';
import { ExperienceService } from '../experience.service';
import { ResponseWrapper } from '../../../core/models/response-wrapper';
import { lastValueFrom } from 'rxjs';
import { DEFAULT_ERROR_MSG } from '../../../shared/app.constante';

@Component({
  selector: 'app-add-or-edit-experience',
  imports: [ReactiveFormsModule],
  templateUrl: './add-or-edit-experience.component.html',
  styleUrl: './add-or-edit-experience.component.css'
})
export class AddOrEditExperienceComponent implements OnInit {

  protected experienceForm!: FormGroup;
  protected isAttemp: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected experience?: Experience;

  constructor(private fb: FormBuilder, private experienceService: ExperienceService, private modalService: ModalService) { }

  ngOnInit(): void {
    this.experience = this.modalService.modalData().experience;
    this.experienceForm = this.fb.group({
      titre: [this.experience?.titre ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      description: [this.experience?.description ?? '', [Validators.required, Validators.minLength(3)]]
    });
  }

  submitForm() {
    this.showAlert = false;
    const experience: Experience = new Experience(this.experience?.id ?? null, this.experienceForm.value.titre, this.experienceForm.value.description);
    if (this.isAttemp) {
      this.isAttemp = false;
      this.addOrEditExperience(experience);
    } else {
      this.alertMsg = this.experience ? "Vous êtes sur le point de modifier cette expérience" : "Vous êtes sur le point d'ajouter une expérience";
      this.isAttemp = true;
      this.showAlert = true;
    }

  }


  async addOrEditExperience(experience: Experience) {
    try {
      let response: ResponseWrapper;
      if (this.experience) {
        response = await lastValueFrom(this.experienceService.updateExperience(experience));
      } else {
        response = await lastValueFrom(this.experienceService.addExperience(experience));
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

}
