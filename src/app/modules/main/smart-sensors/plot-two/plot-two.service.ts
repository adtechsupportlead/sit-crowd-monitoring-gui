import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PlotTwoService {

  constructor(private http: HttpClient) { }

  getEastZone():Observable<any> {
    return this.http.get(`${environment.apiBase}/api/sensor/dict/4`);
  }
}
