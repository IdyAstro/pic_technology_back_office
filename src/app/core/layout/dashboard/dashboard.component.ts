import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { Administrateur } from '../../models/administrateur';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GlobalService } from '../../../shared/services/global.service';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../../shared/services/modal.service';
import { DetailProfilComponent } from '../../../features/profil/detail-profil/detail-profil.component';
import { ChangePasswordComponent } from '../../../features/profil/change-password/change-password.component';
import { ActualityService } from '../../../features/actuality/actuality.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, AfterViewInit {

  protected currentYear = signal("");
  protected isError: boolean = false;
  protected showAlert: boolean = false;
  protected alertMsg: string = "";
  protected currentAdmin = signal<Administrateur>(new Administrateur("", "", ""));
  @ViewChild('myCustomSideBar') private myCustomSideBar!: ElementRef;
  configPathParam: { iTis: boolean, title: string } = { iTis: false, title: "" };

  constructor(private authService: AuthService, private globalService: GlobalService, private cd: ChangeDetectorRef, private modalService: ModalService,private actualityService:ActualityService) { }

  ngOnInit(): void {
    this.currentYear.set(new Date().getFullYear().toString());
    this.authService.administrateur.subscribe( result => {
      this.currentAdmin.set(result);
    });
    this.globalService.isConfigurationPath.subscribe(result => {
      this.configPathParam = result;
      this.cd.detectChanges();
    })
  }

  openDetailModal() {
    this.modalService.openModal(DetailProfilComponent, { title: "Modification de profil", data: { administrateur: this.currentAdmin() } }).subscribe( result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
        this.authService.initAdministrateur();
      }
    });
  }

  openPwdModal() {
    this.modalService.openModal(ChangePasswordComponent, { title: "Modification mot de passe", data: { administrateur: this.currentAdmin() } }).subscribe( result => {
      if (result) {
        this.isError = false;
        this.alertMsg = result.message;
        this.delayAlert();
      }
    });
  }

  logOut(): void {
    this.authService.logOut();
  }

  toggleConfigurationSidebar() {
    const sidbare = this.myCustomSideBar.nativeElement as HTMLElement;
    if (sidbare.classList.contains('mySidebarHidde'))
      sidbare.classList.remove('mySidebarHidde')
    else
      sidbare.classList.add('mySidebarHidde')
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  ngAfterViewInit(): void {
    if (document.getElementById("close-sidebar")) {
      document.getElementById("close-sidebar")?.addEventListener("click", function () {
        document.getElementsByClassName("page-wrapper")[0].classList.toggle("toggled");
      });
    }
  }

}
