import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { AuthRequestModel } from './auth-request-model';
import { Router } from '@angular/router';
import { DEFAULT_ERROR_MSG } from '../../../../shared/app.constante';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  protected currentYear = signal("");
  protected loginForm!: FormGroup;
  @ViewChild('loginError') private loginError!: ElementRef;

  constructor(private formBuilder: FormBuilder, private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.currentYear.set(new Date().getFullYear().toString());
    this.loginForm = this.formBuilder.group({
      adresseEmail: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    // this.checkAdminConnected();
  }

  onSubmit(): void {
    const authRequest = new AuthRequestModel(this.loginForm.value.adresseEmail, this.loginForm.value.password)
    this.authService.loginAdmin(authRequest).subscribe({
      next: response => {
        this.loginSuccess();
      },
      error: error => {
        console.log(error);
        if(error.error.status == 401){
          this.loginError.nativeElement.innerHTML = error.error.message;
          this.loginError.nativeElement.style.display = "block";
        }else {
          this.loginError.nativeElement.innerHTML = DEFAULT_ERROR_MSG;
          this.loginError.nativeElement.style.display = "block";
        }
      }
    })
  }

  private async loginSuccess(): Promise<void> {
    await this.authService.initAdministrateur();
    this.router.navigate([""]);
  }

  private async checkAdminConnected(){
    const isLogin = await this.authService.initAdministrateur();
    if(isLogin){
      this.router.navigate([""]);
    }
  }
}
