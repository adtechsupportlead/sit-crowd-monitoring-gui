import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlertsService {

  constructor(private http: HttpClient) { }

  getAlerts(pageNum:any,limit:any): Observable<any> { 
    return this.http.get(`${environment.apiBase}/api/alert?page=${pageNum}&limit=${limit}`);
  }   

  getAlertsCount(): Observable<any> { 
    return this.http.get(`${environment.apiBase}/api/alert/zoneCounts`);
  }

  getConfig(): Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/config`);
  }  
}
