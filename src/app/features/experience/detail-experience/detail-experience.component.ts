import { Component, OnInit } from '@angular/core';
import { Experience } from '../experience';
import { ModalService } from '../../../shared/services/modal.service';

@Component({
  selector: 'app-detail-experience',
  imports: [],
  templateUrl: './detail-experience.component.html',
  styleUrl: './detail-experience.component.css'
})
export class DetailExperienceComponent implements OnInit {

  protected experience!: Experience;

  constructor(private modalService: ModalService) {}

  ngOnInit(): void {
    this.experience = this.modalService.modalData().experience;
  }

}
