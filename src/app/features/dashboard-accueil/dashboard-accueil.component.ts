import { Component, OnInit, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { Administrateur } from '../../core/models/administrateur';
import { ServicesService } from '../services/services.service';
import { Services } from '../services/services';
import { ProduitsService } from '../produits/produits.service';
import { ExperienceService } from '../experience/experience.service';
import { Produits } from '../produits/produits';
import { Experience } from '../experience/experience';
import { environment } from '../../../environments/environment';

declare class ApexCharts {
  constructor(element: any, options: any)
  render(): void
}

@Component({
  selector: 'app-dashboard-accueil',
  imports: [],
  templateUrl: './dashboard-accueil.component.html',
  styleUrl: './dashboard-accueil.component.css'
})
export class DashboardAccueilComponent implements OnInit {

  protected currentAdmin = signal<Administrateur>(new Administrateur("", "", ""));
  protected recentServicesList: Services[] = [];
  protected recentProduitsList: Produits[] = [];
  protected imgUrl:string = `${environment.apiUrl}/public/produits/img/`
  protected recentExperienceList: Experience[] = [];
  protected totalServices: string = "000";
  protected totalProduits: string = "000";
  protected totalExperience: string = "000";

  protected options = {
    chart: {
      height: 250,
      type: 'donut',
    },
    series: [45, 21, 23, 28],
    labels: ["Item 1", "Item 2", "Item 3", "Item 4"],
    legend: {
      show: false,
      position: 'bottom',
      offsetY: 0,
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      }
    },
    stroke: {
      show: true,
      colors: ['transparent'],
    },
    // dataLabels: {
    //     enabled: false,
    // },
    theme: {
      monochrome: {
        enabled: true,
        color: '#2f55d4',
      }
    },
    responsive: [{
      breakpoint: 633.6,
      options: {
        chart: {
          height: 330,
        },
      }
    }]
  }

  constructor(private authService: AuthService,
    private servicesService: ServicesService,
    private produitsService: ProduitsService,
    private experienceService: ExperienceService,
    
  ) { }

  ngOnInit(): void {
    this.authService.administrateur.subscribe( result => { 
      this.currentAdmin.set(result);
    });
    this.getDataDashboardService();
    this.getDataDashboardProduits();
    this.getDataDashboardExperience();
  }

  private getDataDashboardService(): void {
    this.servicesService.getDataForDashboard().subscribe({
      next: result => {
        this.recentServicesList = result.data.recentService;
        this.totalServices = result.data.totalService;
        this.options.series = []
        this.options.labels = [];
        result.data.stat.forEach((st: any) => {
          this.options.series.push(st.percent);
          this.options.labels.push(st.titre);
        });
        var chart = new ApexCharts(document.querySelector("#serviceChart"), this.options);
        chart.render();
      }
    })
  }

  private getDataDashboardProduits() {
    this.produitsService.getDataForDashboard().subscribe({
      next: result => {
        this.recentProduitsList = result.data.recentProduits;
        this.totalProduits = result.data.totalProduits;
      }
    })
  }

  private getDataDashboardExperience() {
    this.experienceService.getDataForDashboard().subscribe({
      next: result => {
        this.recentExperienceList = result.data.recentExperience;
        this.totalExperience = result.data.totalExperience;
      }
    })
  }

}
