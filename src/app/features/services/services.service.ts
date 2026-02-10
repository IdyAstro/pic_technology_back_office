import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResponseWrapper } from '../../core/models/response-wrapper';
import { Services } from './services';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  private readonly _http: HttpClient = inject(HttpClient);
  
  constructor() { }

  public addServices(formData: FormData): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/service/add`, formData);
  }

  public getAllServices(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/service/list`);
  }

  public getDataForDashboard(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/service/dasboard`);
  }

  public updateServices(formData: FormData): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/service/update`, formData)
  }

  public deleteServices(idServices: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/service/delete/${idServices}`);
  }
  
}
