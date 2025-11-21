import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LogsService {

  constructor(private http: HttpClient) { }

  getLogsTableData(): Observable<any> {
    return this.http.get(`${environment.apiBase}/api/logs`);
  }

  exportCSVOrPDF(data: Array<any>):string{

    if (data.length == 0) {
      return '';
    }
    let propertyNames = Object.keys(data[0]);
    let actualProperNmaes =['User Name','Area','Sub Location','Configuration Type', 'Updated Value','Time']
    let rowWithPropertyNames = actualProperNmaes.join(',') + '\n';
    let csvContent = rowWithPropertyNames;
    let rows: string[] = [];
    data.forEach((item) => {
      let values: string[] = [];
      propertyNames.forEach((key) => {
        let val: any = item[key];
        if (val !== undefined && val !== null) {
          val = new String(val);
        } else {
          val = 'Not Applicable';
        }
        values.push(val);
      });
      rows.push(values.join(','));
    });
    csvContent += rows.join('\n');
    return csvContent;
  }
}
