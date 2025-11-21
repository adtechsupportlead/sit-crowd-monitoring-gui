import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  isCollapsed: BehaviorSubject<boolean>;

  constructor(private http:HttpClient) {
    this.isCollapsed = new BehaviorSubject(true);
   }

   getTodayAlarmCount(){
    return this.http.get<any>(`${environment.apiBase}/api/alert/zoneCountsAll`); 
  }

}
