import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EquipeService } from '../equipe.service.service';
import { Equipe } from '../equipe.model';

@Component({
  selector: 'app-equipe-details',
  imports: [CommonModule],
  templateUrl: './equipe-details.component.html',
  styleUrls: ['./equipe-details.component.css']
})
export class EquipeDetailsComponent implements OnInit {

  equipeDetails: Equipe | null = null;
  isLoading = true;
  isError = false;
  public imageLocalUrl = "'https://backend.pic-technology.net'";

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private equipeService = inject(EquipeService);

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (!id) {
      console.error('ID invalide:', idParam);
      this.isError = true;
      this.isLoading = false;
      return;
    }

    this.loadEquipeDetails(id);
  }

  loadEquipeDetails(id: number): void {
    this.isLoading = true;
    this.isError = false;

    this.equipeService.getEquipeById(id).subscribe({
      next: (res: any) => {
        this.equipeDetails = res.data;  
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
    this.router.navigate(['/equipe']);
  }
}
