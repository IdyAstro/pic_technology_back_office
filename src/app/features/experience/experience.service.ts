import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResponseWrapper } from '../../core/models/response-wrapper';
import { Experience } from './experience';

@Injectable({
  providedIn: 'root'
})
export class ExperienceService {

  private readonly _http: HttpClient = inject(HttpClient);

  constructor() { }

  public addExperience(experience: Experience): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/experience/add`, experience);
  }

  public getAllExperience(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/public/experience/list`);
  }

  public getDataForDashboard(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/experience/dasboard`);
  }

  public updateExperience(experience: Experience): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/experience/update`, experience)
  }

  public deleteExperience(idExperience: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/experience/delete/${idExperience}`);
  }

}
