import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  private _previousUrl: string = "";
  isConfigurationPath: BehaviorSubject<{iTis: boolean, title: string}> = new BehaviorSubject<{iTis: boolean, title: string}>({iTis: false, title: ''});

  constructor() { }

  set previousUrl(url){
    this._previousUrl = url;
  }

  get previousUrl(){
    return this._previousUrl;
  }

}
