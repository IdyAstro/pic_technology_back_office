import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResponseWrapper } from '../../core/models/response-wrapper';

@Injectable({
  providedIn: 'root'
})
export class EquipeService {

  private apiUrl = `${environment.apiUrl}/equipe`;

  constructor(private http: HttpClient) {}

  public getAllEquipes(): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.apiUrl}/public`);
  }

  public getEquipeById(id: number): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.apiUrl}/${id}`);
  }

 public getActualitiesForDashBoard(): Observable<ResponseWrapper> {
  return this.http.get<ResponseWrapper>(`${this.apiUrl}/dashboard`)
 }

  public addEquipe(formData: FormData): Observable<ResponseWrapper> {
    return this.http.post<ResponseWrapper>(this.apiUrl, formData);
  }

  public updateEquipe(formData: FormData, id: number): Observable<ResponseWrapper> {
    return this.http.put<ResponseWrapper>(`${this.apiUrl}/${id}`, formData);
  }

  public deleteEquipe(id: number): Observable<ResponseWrapper> {
    return this.http.delete<ResponseWrapper>(`${this.apiUrl}/${id}`);
  }
}
