import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthRequestModel } from './pages/login/auth-request-model';
import { BehaviorSubject, lastValueFrom, Observable, Subject } from 'rxjs';
import { ResponseWrapper } from '../models/response-wrapper';
import { environment } from '../../../environments/environment';
import { Administrateur } from '../models/administrateur';
import { Router } from '@angular/router';
import { PasswordDTO } from '../models/password-dto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http: HttpClient = inject(HttpClient);
  private router: Router = inject(Router);
  // private _administrateur?: Administrateur;
  private _administrateur: BehaviorSubject<Administrateur> = new BehaviorSubject<Administrateur>(new Administrateur("", "", ""));
  constructor() { }

  // set administrateur(administrateur: Administrateur) {
  //   this._administrateur = administrateur;
  // }

  get administrateur() {
    return this._administrateur!;
  }

  public updateAdministrateur(admin: Administrateur): Observable<ResponseWrapper> {
    return this.http.put<ResponseWrapper>(`${environment.apiUrl}/administrateur/update`, admin);
  }

  public updatePassword(pwdDTO: PasswordDTO): Observable<ResponseWrapper> {
    return this.http.put<ResponseWrapper>(`${environment.apiUrl}/administrateur/updatePwd`, pwdDTO);
  }

  public loginAdmin(authRequest: AuthRequestModel): Observable<ResponseWrapper> {
    return this.http.post<ResponseWrapper>(`${environment.apiUrl}/auth/connect`, authRequest);
  }

  public getMyProfile(): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${environment.apiUrl}/administrateur/collect`);
  }

  public logOut(): void {
    this.http.get<ResponseWrapper>(`${environment.apiUrl}/auth/logout`).subscribe( res => {
      this._administrateur.next(new Administrateur("", "", ""));
      this._administrateur.complete();
      this.router.navigate(['login']);
    });
  }

  public isLogin(): boolean {

    return (this._administrateur.getValue().prenom.length > 0) ? true : false;
  }

  public async initAdministrateur(): Promise<boolean> {
    try {
      const response = await lastValueFrom(this.getMyProfile());
      this._administrateur?.next(response.data);
      return true;
    }catch(e){
      return false;
    }
    
  }

}
