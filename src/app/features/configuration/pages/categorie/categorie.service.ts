import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Categorie } from './categorie';
import { Observable } from 'rxjs';
import { ResponseWrapper } from '../../../../core/models/response-wrapper';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

  private readonly _http: HttpClient = inject(HttpClient);
  
  constructor() { }

  public addCategorie(categorie: Categorie): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/config/categorie/add`, categorie);
  }

  public getAllCategorie(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/config/categorie/list`);
  }

  public updateCategorie(categorie: Categorie): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/config/categorie/update`, categorie)
  }

  public deleteCatrgorie(idCategorie: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/config/categorie/delete/${idCategorie}`);
  }
}
