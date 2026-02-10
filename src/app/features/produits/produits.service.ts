import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResponseWrapper } from '../../core/models/response-wrapper';

@Injectable({
  providedIn: 'root'
})
export class ProduitsService {

  private readonly _http: HttpClient = inject(HttpClient)

  constructor() { }

  public addproduits(produit: FormData): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/produits/add`, produit);
  }

  public getAllproduits(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/produits/list`);
  }

  public getDataForDashboard(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/produits/dasboard`);
  }

  public updateproduits(produits: FormData): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/produits/update`, produits)
  }

  public deleteproduits(idproduits: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/produits/delete/${idproduits}`);
  }
}
