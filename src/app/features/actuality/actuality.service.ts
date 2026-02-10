import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import { ResponseWrapper } from '../../core/models/response-wrapper';

@Injectable({
  providedIn: 'root'
})
export class ActualityService {

  private baseUrl: string = `${environment.apiUrl}/actuality`;

  constructor(private http: HttpClient) { }


  addActuality(formData: FormData): Observable<ResponseWrapper> {
    return this.http.post<ResponseWrapper>(this.baseUrl, formData);
  }

  updateActuality(formData: FormData, id: number): Observable<ResponseWrapper> {
    return this.http.put<ResponseWrapper>(`${this.baseUrl}/${id}`, formData);
  }
  public getAllActualities(page: number = 0, size: number = 6): Observable<ResponseWrapper> {
  return this.http.get<ResponseWrapper>(
    `${this.baseUrl}/public`,
    {
      params: {
        page: page.toString(),
        size: size.toString()
      }
    }
  );
}

  getActualityById(id: number): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.baseUrl}/${id}`);
  }

  deleteActuality(id: number): Observable<ResponseWrapper> {
    return this.http.delete<ResponseWrapper>(`${this.baseUrl}/${id}`);
  }

  
  getRecentActualitiesForDashboard(): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.baseUrl}/dashboard`);
  }
}
