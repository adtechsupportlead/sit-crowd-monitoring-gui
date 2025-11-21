import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CountConfig} from './configurations.component';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationsService {

  constructor(private http: HttpClient) { }

  getPeopleCountingCameraValues(): Observable<CountConfig[]> {
    return this.http.get<CountConfig[]>(`${environment.apiBase}/api/count/config`);
  } 

  updatetPeopleCountingCameraValues(countConfig: CountConfig): Observable<any> {
    console.log(countConfig);
    return this.http.put(`${environment.apiBase}/api/count/config`, countConfig);
  }

  getSmartSensorsValues(): Observable<any> {
    return this.http.get(`${environment.apiBase}/api/sensor/configs`);
  } 

  updatetSmartSensorsValues(smartsensorconfig: any): Observable<any> {
    console.log(smartsensorconfig);
    return this.http.put(`${environment.apiBase}/api/sensor/config`, smartsensorconfig);
  }
}
