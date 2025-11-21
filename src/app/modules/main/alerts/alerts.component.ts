import { Component, OnInit } from '@angular/core';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { AlertsService } from './alerts.service';
import { NzNotificationModule, NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { takeUntil } from 'rxjs/operators';
import { AppService } from 'src/app/app.service';


export class Alert {
  zone: number;
  status: string;
  area: string;
  treshold: number;
  startdate: Date;
  enddate: Date;
  duration: string;
  max: number;
}

@Component({
  selector: 'app-alerts',
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.scss']
})
export class AlertsComponent extends BasicComponent implements OnInit{
  
  public now: Date = new Date();
  alerts: any;
  zoneCounts: any = {};
  zoneCount0: number = 0;
  zoneCount1: number = 0;
  zoneCount2: number = 0;
  pageNumber: any =1;
  totalPages: any=1;
  camera: any;
  numberOfRows: any=10;
  rowNumberOffset: any = 0;
  minRows: number = 1;
  maxRows: number = 20;

  constructor(
    public service: AlertsService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService,
  ) { 
    super(toast,dialog,appService);
    this.now = new Date();
  }

  ngOnInit(): void {
    this.getAlerts(1);
    this.getAlertsCount();
    this.rowNumberOffset = 0 ;
    this.getConfig();
  }
 
  getAlerts(pageNum:any) {
    this.service.getAlerts(pageNum, this.numberOfRows).pipe(takeUntil(this.destroy$)).subscribe(
      res => {
        this.alerts = res?.records;
        this.totalPages = res?.totalPages;
      },
      err => {
        this.showError('Unable to retrieve alarm data','Alarms');
      }
    )
  }

  getAlertsCount() {
    this.service.getAlertsCount().pipe(takeUntil(this.destroy$)).subscribe(
      res => {
        this.zoneCount0 = res?.CampusHeartForum;
        this.zoneCount1 = res?.MainEntrance;
        this.zoneCount2 = res?.DropOff;
      },
      err => {
        this.showError('Unable to retrieve alarm Count data','Alarms Count');
      }
    )
  }

  validateInput(event: any) {
    const keyCode = event.keyCode;
    const validKeys = [8, 46, 37, 39]; 
    if ((event.key === '-' && event.target.selectionStart !== 0) || 
        (event.key === 'e') || 
        (keyCode < 48 || keyCode > 57) && 
        !validKeys.includes(keyCode)) {
      event.preventDefault();
    }

    const currentValue = parseInt(event.target.value + event.key, 10);
    if (currentValue > this.maxRows) {
      event.preventDefault();
    }
  }

  getConfig() {
    this.service.getConfig().pipe(takeUntil(this.destroy$)).subscribe(
      res => {
        this.camera = res;
        console.log(this.camera);
      },
      err => {
        this.showError('Unable to retrieve counting camera data','Cameras');
      }
    )
}

updateRows() {
  this.getAlerts(1);
  this.pageNumber=1;
  this.rowNumberOffset = 0;
}

  previousPage(){
    this.pageNumber=this.pageNumber -1;
    this.getAlerts(this.pageNumber); 
    this.rowNumberOffset = this.rowNumberOffset - this.numberOfRows;
  }

  nextPage(){
    this.pageNumber=this.pageNumber +1;   
    this.getAlerts(this.pageNumber);
    this.rowNumberOffset = this.rowNumberOffset + this.numberOfRows;
  }

  calculateDurationInMinutes(startTime: Date, stopTime: Date): number {
    const start = new Date(startTime).getTime();
    const stop = new Date(stopTime).getTime();
    const durationMs = stop - start;
    const durationMinutes = Math.floor(durationMs / (1000 * 60));
    return durationMinutes;
  }
  

}
