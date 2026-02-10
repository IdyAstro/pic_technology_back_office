import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Volet } from './volet';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { ResponseWrapper } from '../../../../core/models/response-wrapper';

@Injectable({
  providedIn: 'root'
})
export class VoletService {

  private readonly _http: HttpClient = inject(HttpClient);

  constructor() { }

  public addVolet(volet: Volet): Observable<ResponseWrapper>{
    return this._http.post<ResponseWrapper>(`${environment.apiUrl}/config/volet/add`, volet);
  }

  public getAllVolet(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${environment.apiUrl}/config/volet/list`);
  }

  public updateVolet(volet: Volet): Observable<ResponseWrapper> {
    return this._http.put<ResponseWrapper>(`${environment.apiUrl}/config/volet/update`, volet);
  }

  public deleteVolet(idVolet: number): Observable<ResponseWrapper> {
    return this._http.delete<ResponseWrapper>(`${environment.apiUrl}/config/volet/delete/${idVolet}`);
  }

}
