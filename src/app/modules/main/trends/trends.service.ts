import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CountConfig } from '../configurations/configurations.component';

@Injectable({
  providedIn: 'root'
})
export class TrendsService {

  constructor(private http: HttpClient) { }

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

  getDailyCountMax(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/dayCalculations/${zone}`, { 
      params: {
      date: dates
    }});
  }

  getDailyCountMaxOverall(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/dayCalculationsOverall`, {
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

  getMonthZonePeopleCount(zone:number, months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month/${zone}`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthAllPeopleCount(months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/month`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthlyCountMax(zone:number, months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/monthCalculations/${zone}`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthlyCountMaxOverall(months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/monthCalculationsOverall`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getYearZonePeopleCount(zone:number, years: any, isthistimeyear: boolean):Observable<any> {
    console.log(zone,years);
    return this.http.get(`${environment.apiBase}/api/count/year/${zone}`, {
      params: {
        year: years,
        isthistimeyear: isthistimeyear
      }
    });
  }

  getYearAllPeopleCount(years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/year`, {
      params: {
        year: years,
        isthistimeyear: isthistimeyear
      }
    });
  }

  getyearlyCountMax(zone:number, years: any, isthistimeyear: boolean):Observable<any> {
    console.log(zone,years);
    return this.http.get(`${environment.apiBase}/api/count/yearCalculations/${zone}`, {
      params: {
        year: years,
        isthistimeyear: isthistimeyear
      }
    });
  }

  getyearlyCountMaxOverall(years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/count/yearCalculationsOverall`, {
      params: {
        year: years,
        isthistimeyear: isthistimeyear
      }
    });
  }

  getDayZoneAlarmCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/day/${zone}`, { 
      params: {
      date: dates
    }});
  }

  getDayAllAlarmCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/day`, {
      params: {
        date: dates
      }
    });
  }

  getDailyAlarmMax(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/dayCalculations/${zone}`, { 
      params: {
      date: dates
    }});
  }

  getDailyAlarmMaxOverall(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/dayCalculationsOverall/day`, {
      params: {
        date: dates
      }
    });
  }

  getWeekZoneAlarmCount(zone:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/week/${zone}`, {
      params: {
        date: dates
      }
    });
  }

  getWeekAllAlarmCount(dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/week`, {
      params: {
        date: dates
      }
    });
  }

  getMonthZoneAlarmCount(zone:number, months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/month/${zone}`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthAllAlarmCount(months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/month`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthlyAlarmMax(zone:number, months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/monthCalculations/${zone}`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getMonthlyAlarmMaxOverall(months: any, years:any,isthistime: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/monthCalculationsOverall`, {
      params: {
        month: months,
        year: years,
        isthistime: isthistime
      }
    });
  }

  getYearZoneAlarmCount(zone:number, years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/year/${zone}`, {
      params: {
        year: years,
        isthistimeyear : isthistimeyear
      }
    });
  }

  getYearAllAlarmCount(years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/year`, {
      params: {
        year: years,
        isthistimeyear:isthistimeyear
      }
    });
  }

  getyearlyAlarmMax(zone:number, years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/yearCalculations/${zone}`, {
      params: {
        year: years,
        isthistimeyear : isthistimeyear
      }
    });
  }

  getyearlyAlarmMaxOverall(years: any, isthistimeyear: boolean):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/yearCalculationsOverall`, {
      params: {
        year: years,
        isthistimeyear:isthistimeyear
      }
    });
  }

  getBenchmarkCopnfig(zone:number,startdate:string,enddate:string){
    return this.http.get<Array<any>>(`${environment.apiBase}/api/count/BenchMarkValues?zone=${zone}&startDate=${startdate}&endDate=${enddate}`).toPromise();

  }

  getBenchmarkCopnfigYear(zone:number,startdate:string,enddate:string){
    return this.http.get<Array<any>>(`${environment.apiBase}/api/count/BenchMarkValuesYearly?zone=${zone}&startDate=${startdate}&endDate=${enddate}`).toPromise();

  }

  getBenchmarkCopnfigDay(zone:number,startdate:string){
    return this.http.get<Array<any>>(`${environment.apiBase}/api/count/DailyBenchmark?zone=${zone}&startDate=${startdate}`).toPromise();

  }

  getPeopleCountingCameraValues(): Observable<CountConfig[]> {
    return this.http.get<CountConfig[]>(`${environment.apiBase}/api/count/config`);
  } 


  downloadXLSX(download:boolean, zones:number, periods:number, dates: any, isinitial:boolean ):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/xslx/report/${download}/${isinitial}`, {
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

  downloadXLSXAll(download:boolean, periods:number, dates: any, isinitial:boolean ):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/xslx/reportAll/${download}/${isinitial}`, {
      responseType: 'blob' as 'json',
      observe: 'response',
      params: {
        period : periods,
        date :dates 
      }
    }
    );
  }

  downloadXLSXAlarm(download:boolean, zones:number, periods:number, dates: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/alert/report/${download}`, {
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

  getWestZone(selectedDate: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/sensor/dictForUserDate/3`, {
      params: { selectedDate }
    });
  }

  getEastZone(selectedDate: any):Observable<any> {
    return this.http.get(`${environment.apiBase}/api/sensor/dictForUserDate/4`, {
      params: { selectedDate }
    });
  }
}
