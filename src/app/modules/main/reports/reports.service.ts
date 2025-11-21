import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  constructor(private http: HttpClient) { }

  downloadXLSX(download:boolean, zones:number, periods:number, dates: any):Observable<any> {
    console.log("get get egt");
    return this.http.get(`${environment.apiBase}/api/count/report/${download}`, {
      responseType: 'blob' as 'json',
      observe: 'response',
      params: {
        zone: zones,
        period : periods,
        date :dates
      }
    }
    );
  }

  getDayZonePeopleCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/day/${zone}`, { 
      params: {
      date: dates
    }});
  }

  getDayAllPeopleCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/day`, {
      params: {
        date: dates
      }
    });
  }

  getWeekZonePeopleCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/week/${zone}`, {
      params: {
        date: dates
      }
    });
  }

  getWeekAllPeopleCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/week`, {
      params: {
        date: dates
      }
    });
  }

  getMonthZonePeopleCount(zone:number, months: any, years:any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month/${zone}`, {
      params: {
        month: months,
        year: years
      }
    });
  }

  getMonthAllPeopleCount(months: any, years:any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month`, {
      params: {
        month: months,
        year: years
      }
    });
  }

  getYearZonePeopleCount(zone:number, years: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/year/${zone}`, {
      params: {
        year: years
      }
    });
  }

  getYearAllPeopleCount(years: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/year`, {
      params: {
        year: years
      }
    });
  }

  getDayZoneAlarmCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/day/${zone}`, { 
      params: {
      date: dates
    }});
  }

  getDayAllAlarmCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/day`, {
      params: {
        date: dates
      }
    });
  }

  getWeekZoneAlarmCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/week/${zone}`, {
      params: {
        date: dates
      }
    });
  }

  getWeekAllAlarmCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/week`, {
      params: {
        date: dates
      }
    });
  }

  getMonthZoneAlarmCount(zone:number, months: any, years:any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month/${zone}`, {
      params: {
        month: months,
        year: years
      }
    });
  }

  getMonthAllAlarmCount(months: any, years:any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month`, {
      params: {
        month: months,
        year: years
      }
    });
  }

  getYearZoneAlarmCount(zone:number, years: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/year/${zone}`, {
      params: {
        year: years
      }
    });
  }

  getYearAllAlarmCount(years: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/year`, {
      params: {
        year: years
      }
    });
  }
}
