import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { ResponseWrapper } from '../../../../core/models/response-wrapper';
import { Contact } from './contact';
import { ReseauSocial } from './reseau-social';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private readonly _http: HttpClient = inject(HttpClient);

  constructor() { }

  public getContact(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/config/contact/get`);
  }

  public updateContact(contact: Contact): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/config/contact/update`, contact)
  }

  // ################################ Reseau Social ######################################

  public addReseauSocial(reseauSocial: ReseauSocial): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/config/rs/add`, reseauSocial);
  }

  public getAllReseauSocial(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/config/rs/list`);
  }

  public updateReseauSocial(reseauSocial: ReseauSocial): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/config/rs/update`, reseauSocial);
  }

  public deleteReseauSocial(idReseauSocial: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/config/rs/delete/${idReseauSocial}`);
  }
}
