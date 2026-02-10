import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { ActualityListComponent } from '../actuality-list/actuality-list.component';
import { ActualityService } from '../actuality.service';
import { Actuality } from '../actuality.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-actuality-details',
  imports: [CommonModule],
  templateUrl: './actuality-details.component.html',
  styleUrl: './actuality-details.component.css'
})
export class ActualityDetailsComponent implements OnInit {

  actualityDetails: Actuality | null = null;
  isLoading = true;
  isError = false;
  public imageLocalUrl = "'https://backend.pic-technology.net'";

  private route = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private actualityService = inject(ActualityService);

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (!id) {
      console.error('ID invalide:', idParam);
      this.isError = true;
      this.isLoading = false;
      return;
    }

    this.loadActualityDetails(id);
  }

  loadActualityDetails(id: number): void {
    this.isLoading = true;
    this.isError = false;

    this.actualityService.getActualityById(id).subscribe({
      next: (res: any) => {
        this.actualityDetails = res.data;  
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des détails :', err);
        this.isError = true;
        this.isLoading = false;
      }
    });
  }

  backToList() {
    this.route.navigate(['/actuality']);
  }
}
