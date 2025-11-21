import { Component, OnInit, OnChanges, ElementRef,ViewChild, ChangeDetectorRef, AfterViewInit, HostListener} from '@angular/core';
import { formatDate,DatePipe } from '@angular/common';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { TrendsService } from './trends.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from 'src/app/app.service';
import { switchMap, takeUntil } from 'rxjs/operators';
import * as XLSX from 'xlsx';
import { downloadFile } from 'src/app/helper';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexGrid,
  ApexLegend,
  ApexYAxis,
  ApexTooltip,
  ApexResponsive,
} from "ng-apexcharts";
import { forkJoin, of } from 'rxjs';

export type ChartOptionsBar = {
  series: ApexAxisChartSeries;
  //chart: ApexChart & ApexResponsive;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis:ApexYAxis;
  dataLabels: ApexDataLabels;
  legend:ApexLegend;
  grid: ApexGrid;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  responsive: ApexResponsive[];
};

export type ChartOptionsAlarm = {
  series: ApexAxisChartSeries;
  //chart: ApexChart & ApexResponsive;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis:ApexYAxis;
  dataLabels: ApexDataLabels;
  legend:ApexLegend;
  grid: ApexGrid;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  responsive: ApexResponsive[];
};

export class CountConfig{
  tagId: number;
  zone: number;
  uri: string;
  fmThreshold: number;
  capacity: number;
}

@Component({
  selector: 'app-trends',
  templateUrl: './trends.component.html',
  styleUrls: ['./trends.component.scss'],
  providers: [DatePipe]
})
export class TrendsComponent extends BasicComponent implements OnInit, OnChanges{

  @ViewChild("chart") chart: ChartComponent;
  public ChartOptionsBar: Partial<ChartOptionsBar>;
  public ChartOptionsAlarm: Partial<ChartOptionsBar>;

  countConfigs: CountConfig[];
  bar_people: any;
  bar_alarm: any;
  xName: any;
  yName:any;
  peopleCountValue: any;
  peopleCountDateTime: any;
  alarmCountValue: any;
  alarmCountDateTime: any;
  id: any = '24H';
  isMonthPickerOpen = false; 

  selectedZone: number = 0;
  isPopoverOpen: boolean = false;
  emptyPeopledata: boolean = true;
  emptyAlarmdata: boolean = true;
  isthistime: boolean = true;
  isthistimeyear: boolean = true;
  chartBenchmark: any[];
  firstDate: string;
  lastDayOfMonth: string;
  chartBenchmarkYear: any[];
  firstDateyear: string;
  lastDateyear: string;
  isLoadingData: boolean = false;
  ismonthinitial:boolean =true;
  isyearinitial:boolean =true;
  selectChangeHandler (event: any) {
    this.selectedZone = event.target.value;
    this.getPeopleCountChart();
    this.getAlarmCountChart();
  }
  
  currentDate = new Date();
  yesterday: Date = new Date(this.currentDate.getTime() - 1 * 24 * 60 * 60 * 1000);
  selectedDate: any = formatDate(this.currentDate, 'yyyy-MM-dd', 'en-US');
  formattedDate0 = this.datePipe.transform(this.yesterday, 'dd MMM yyyy');
  parts0 = this.formattedDate0.split(' ');
  month0 = this.parts0[1].charAt(0).toUpperCase() + this.parts0[1].slice(1).toLowerCase();
  formattedDate = this.datePipe.transform(this.currentDate, 'dd MMM yyyy');
  parts = this.formattedDate.split(' ');
  month = this.parts[1].charAt(0).toUpperCase() + this.parts[1].slice(1).toLowerCase();
  selectedWeek = this.parts0[0] + ' ' + this.month0 + ' ' + this.parts0[2];
  selectedweek1: any = formatDate(this.yesterday, 'yyyy-MM-dd', 'en-US');
  selectedDateNewFormat: any = this.parts[0] + ' ' + this.month + ' ' + this.parts[2];
  selectedWeekNewFormat: any = this.selectedWeek;
  sixDaysAgo = new Date(this.currentDate.getTime() - 7 * 24 * 60 * 60 * 1000);
  formattedSixDate = this.datePipe.transform(this.sixDaysAgo, 'dd MMM yyyy');
  partsSix = this.formattedSixDate.split(' ');
  monthSix = this.partsSix[1].charAt(0).toUpperCase() + this.partsSix[1].slice(1).toLowerCase();
  selectedDateSixDaysAgo: any = this.partsSix[0] + ' ' + this.monthSix + ' ' + this.partsSix[2];
  selectedDateSixDaysAgo1=formatDate(this.sixDaysAgo, 'yyyy-MM-dd', 'en-US');
  selectedDateSixDaysAgoNewFormat:any = this.selectedDateSixDaysAgo;
  formattedMonth = this.datePipe.transform(this.currentDate, 'MMMM');
  selectedMonth = this.formattedMonth.charAt(0).toUpperCase() + this.formattedMonth.slice(1).toLowerCase();
  selectedYear:any = formatDate(this.currentDate, 'yyyy', 'en-US');
  selectedYearOnly:any = formatDate(this.currentDate, 'yyyy', 'en-US');
  
  lastMonthdate=new Date(this.currentDate.getTime() - 30 * 24 * 60 * 60 * 1000);
  formattedLastMonth = this.datePipe.transform(this.lastMonthdate, 'MMMM');
  selectedLastMonth = this.formattedLastMonth.charAt(0).toUpperCase() + this.formattedLastMonth.slice(1).toLowerCase();
  lastYear = new Date(this.currentDate.getTime() - 365 * 24 * 60 * 60 * 1000);
  selectedLastYear:any = formatDate(this.lastYear, 'yyyy', 'en-US');
  Tvalue = [];
  disableFutureDates = (current: Date): boolean => {
    return current > new Date();
  }
  onChangeDate(date){
    this.selectedDate = formatDate(date, 'yyyy-MM-dd', 'en-US');
    const formattedDated = this.datePipe.transform(this.selectedDate, 'dd MMM yyyy');
    const partsd = formattedDated.split(' ');
    const monthd = partsd[1].charAt(0).toUpperCase() + partsd[1].slice(1).toLowerCase();
    this.selectedDateNewFormat = partsd[0] + ' ' + monthd + ' ' + partsd[2];
    this.buttonClick('24H');
    this.elementRef.nativeElement.ownerDocument.body.click();
  }

  onChangeWeek(week){
    this.selectedWeek = formatDate(week, 'yyyy-MM-dd', 'en-US');
    this.selectedweek1= formatDate(week, 'yyyy-MM-dd', 'en-US');
    const formattedDated = this.datePipe.transform(this.selectedWeek, 'dd MMM yyyy');
    const partsd = formattedDated.split(' ');
    const monthd = partsd[1].charAt(0).toUpperCase() + partsd[1].slice(1).toLowerCase(); 
    this.selectedWeekNewFormat = partsd[0] + ' ' + monthd + ' ' + partsd[2];
    this.selectedDateSixDaysAgo = this.datePipe.transform(
      new Date(new Date(this.selectedWeek).getTime() - 6 * 24 * 60 * 60 * 1000),
      'yyyy-MM-dd'
    );
    this.selectedDateSixDaysAgo1 = this.datePipe.transform(
      new Date(new Date(this.selectedWeek).getTime() - 6 * 24 * 60 * 60 * 1000),
      'yyyy-MM-dd'
    );
    const formattedDatew = this.datePipe.transform(this.selectedDateSixDaysAgo, 'dd MMM yyyy');
    const partsw = formattedDatew.split(' ');
    const monthw= partsw[1].charAt(0).toUpperCase() + partsw[1].slice(1).toLowerCase();
    this.selectedDateSixDaysAgoNewFormat = partsw[0] + ' ' + monthw + ' ' + partsw[2];
    this.buttonClick('7D');
    this.elementRef.nativeElement.ownerDocument.body.click();
  }

  onChangeMonth(monthth){
    this.isthistime = false;
    this.formattedMonth = this.datePipe.transform(monthth, 'MMMM');
    this.selectedMonth = this.formattedMonth.charAt(0).toUpperCase() + this.formattedMonth.slice(1).toLowerCase();
    this.selectedYear = formatDate(monthth, 'yyyy', 'en-US');
    this.firstDate = formatDate(monthth, 'yyyy-MM-01', 'en-US');

    const lastDayOfMonthDate = new Date(monthth.getFullYear(), monthth.getMonth() + 1, 0);
    this.lastDayOfMonth = formatDate(lastDayOfMonthDate, 'yyyy-MM-dd', 'en-US');
    this.buttonClick('30D');
    this.elementRef.nativeElement.ownerDocument.body.click();
    this.ismonthinitial =false;
  }

  onChangeYear(year){
    this.firstDateyear = formatDate(year, 'yyyy-01-01', 'en-US');
    this.lastDateyear = formatDate(year, 'yyyy-12-31', 'en-US');
    this.isthistimeyear = false;
    this.selectedYearOnly = formatDate(year, 'yyyy', 'en-US');
    this.buttonClick('12M');
    this.elementRef.nativeElement.ownerDocument.body.click();
    this.isyearinitial =false;
  }


  constructor(
    public service: TrendsService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService,
    private datePipe: DatePipe,
    private elementRef: ElementRef
   ) 
  {
    super(toast,dialog,appService);
  const pastDate = new Date(); 
  pastDate.setDate(pastDate.getDate() - 30); 
  this.firstDate = formatDate(pastDate, 'yyyy-MM-dd', 'en-US');
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  this.lastDayOfMonth = formatDate(yesterday, 'yyyy-MM-dd', 'en-US');

  const today1 = new Date();
  const lastYearFirstDate = new Date(today1.getFullYear() - 1, today1.getMonth(), 1);
  this.firstDateyear = formatDate(lastYearFirstDate, 'yyyy-MM-dd', 'en-US');

  const lastMonthLastDate = new Date(today1.getFullYear(), today1.getMonth(), 0);
  this.lastDateyear = formatDate(lastMonthLastDate, 'yyyy-MM-dd', 'en-US');
   }

  ngOnInit(): void {
  this.buttonClick('24H');
  this.setBarPeople(this.peopleCountValue,this.peopleCountDateTime,this.id);
  this.setBarAlarm(this.alarmCountValue,this.alarmCountDateTime,this.id);
  }

  ngOnChanges(): void {
  }

  buttonClick(timeRanges: any = '24H') {
    this.id = timeRanges;
    if(timeRanges == '24H') {
      this.yName = "People Count"
    }
    else if (timeRanges == '7D' || timeRanges == '30D') {
      this.yName = "People Count Average"
    }
    else {
      this.yName = "People Count Average"
    }
    
    this.getPeopleCountChart();
    this.getAlarmCountChart();
  }

getPeopleCountChart() {
    this.isLoadingData = true;
    this.setLoading(false);
  
    let method;
    let benchmarkDataObservable;
    let methodObservable;
  
    if (this.id == '24H') {
      if (this.selectedZone == 3) {
        method = this.service.getDayAllPeopleCount(this.selectedDate);
      } else {
        method = this.service.getDayZonePeopleCount(this.selectedZone, this.selectedDate);
        benchmarkDataObservable = this.getTvalue(this.selectedZone, this.selectedDate);
      }
      methodObservable = method;
    } else if (this.id == '7D') {
      if (this.selectedZone == 3) {
        method = this.service.getWeekAllPeopleCount(this.selectedWeek);
      } else {
        method = this.service.getWeekZonePeopleCount(this.selectedZone, this.selectedWeek);
        benchmarkDataObservable = this.getChartBenchmarkData(this.selectedZone, this.selectedDateSixDaysAgo1, this.selectedweek1);
      }
      methodObservable = method;
    } else if (this.id == '30D') {
      const monthNumber = this.getMonthNumber(this.selectedMonth);
      if (this.selectedZone == 3) {
        method = this.service.getMonthAllPeopleCount(monthNumber, this.selectedYear, this.isthistime);
      } else {
        method = this.service.getMonthZonePeopleCount(this.selectedZone, monthNumber, this.selectedYear, this.isthistime);
        benchmarkDataObservable = this.getChartBenchmarkData(this.selectedZone, this.firstDate, this.lastDayOfMonth);
      }
      methodObservable = method;
    } else {
      if (this.selectedZone == 3) {
        method = this.service.getYearAllPeopleCount(this.selectedYearOnly, this.isthistimeyear);
      } else {
        method = this.service.getYearZonePeopleCount(this.selectedZone, this.selectedYearOnly, this.isthistimeyear);
        benchmarkDataObservable = this.getChartBenchmarkYearData(this.selectedZone, this.firstDateyear, this.lastDateyear);
      }
      methodObservable = method;
    }
  
    if (methodObservable) {
      methodObservable.pipe(
        switchMap(res => {
          const methodObservableResult = of(res);
          const benchmarkDataObservable$ = benchmarkDataObservable ? benchmarkDataObservable : of(null);
          return forkJoin([methodObservableResult, benchmarkDataObservable$]);
        }),
        takeUntil(this.destroy$)
      ).subscribe(
        ([methodRes, benchmarkDataRes]) => {
          this.peopleCountValue = methodRes.map((peopleCount: any) => peopleCount.value);
          this.peopleCountDateTime = methodRes.map((peopleCount: any) => peopleCount.timeStamp);
          this.setBarPeople(this.peopleCountValue, this.peopleCountDateTime, this.id);
          
          this.emptyPeopledata = this.peopleCountValue.every(value => value === 0);

          this.setLoading(false);
          this.isLoadingData = false;
        },
        err => {
          this.showError('Unable to retrieve people count trends data', 'Trends');
          this.isLoadingData = false;
        }
      );
    }
  }
  
  async getTvalue(loc: number, startdate: string) {

    this.Tvalue = [];

    await this.service
      .getBenchmarkCopnfigDay(loc, startdate)
      .then((data) => {
        this.Tvalue = Array(96).fill(data);
      });
      console.log(this.Tvalue);
  }


  getMonthNumber(monthName: string): number {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const index = monthNames.findIndex(name => name.toLowerCase() === monthName.toLowerCase());
    return index !== -1 ? index + 1 : null; 
  }

  async getChartBenchmarkData(loc: number, startdate: string,enddate: string) {

    this.chartBenchmark=[];

    await this.service
      .getBenchmarkCopnfig(loc, startdate, enddate)
      .then((data) => {
        data.forEach((element) => {
          this.chartBenchmark.push(element.yValue);
        });
      });
  }

  async getChartBenchmarkYearData(loc: number, startdate: string,enddate: string) {

    this.chartBenchmarkYear=[];

    await this.service
      .getBenchmarkCopnfigYear(loc, startdate, enddate)
      .then((data) => {
        data.forEach((element) => {
          this.chartBenchmarkYear.push(element.yValue);
        });
      });
  }

  

  getAlarmCountChart() {
  
    this.setLoading(false);

    let method;

    if (this.id == '24H') {
      if (this.selectedZone == 3)
        method = this.service.getDayAllAlarmCount(this.selectedDate);
      else {
        method = this.service.getDayZoneAlarmCount(this.selectedZone, this.selectedDate);
      }
    }

    else if (this.id == '7D') {
      if (this.selectedZone == 3)
        method = this.service.getWeekAllAlarmCount(this.selectedWeek);
      else {
        method = this.service.getWeekZoneAlarmCount(this.selectedZone, this.selectedWeek);
      }
    }

    else if (this.id == '30D') {
      const monthNumber = this.getMonthNumber(this.selectedMonth);
      if (this.selectedZone == 3)
        method = this.service.getMonthAllAlarmCount(monthNumber,this.selectedYear,this.isthistime);
      else {
        method = this.service.getMonthZoneAlarmCount(this.selectedZone, monthNumber,this.selectedYear,this.isthistime);
      }
    }

    else {
      if (this.selectedZone == 3)
        method = this.service.getYearAllAlarmCount(this.selectedYearOnly,this.isthistimeyear);
      else {
        method = this.service.getYearZoneAlarmCount(this.selectedZone, this.selectedYearOnly,this.isthistimeyear);
      }
    }

    method.pipe(takeUntil(this.destroy$)).subscribe(
      res  => {    
        this.alarmCountValue = res.map((alarmCount:any)=>alarmCount.value);
        this.alarmCountDateTime = res.map((alarmCount:any)=>alarmCount.timeStamp);
        this.setBarAlarm(this.alarmCountValue,this.alarmCountDateTime,this.id);
        if (this.alarmCountValue.every(value => value === 0)) {
          this.emptyAlarmdata = true; 
        } else {
          this.emptyAlarmdata = false; 
        }
        this.setLoading(false);
      },
      err => {
        this.showError('Unable to retrieve alarm count trends data','Trends');
      }
    )
  }

  export() {
    this.setLoading(false);
    let method;
    let methodAlarm;
    let workbook = XLSX.utils.book_new();
    let sheetNames = ['People_Count', 'Alarm_Count'];
  
    if (this.id == '24H') {
      if(this.selectedZone == 3){
        method = this.service.downloadXLSXAll(true, 0, this.selectedDate, false);
      }else{
        method = this.service.downloadXLSX(true, this.selectedZone, 0, this.selectedDate, false);
      } 
    } 
    else if (this.id == '7D') {
      if(this.selectedZone == 3){
        method = this.service.downloadXLSXAll(true,1, this.selectedweek1,false);
      }else{
        method = this.service.downloadXLSX(true, this.selectedZone, 1, this.selectedweek1,false);
      }
    }
     else if (this.id == '30D') {
      if(this.selectedZone == 3){
        method = this.service.downloadXLSXAll(true,2, this.lastDayOfMonth, this.ismonthinitial);
      }else{
        method = this.service.downloadXLSX(true, this.selectedZone, 2, this.lastDayOfMonth, this.ismonthinitial);
      }
    }
     else {
      if(this.selectedZone == 3){
        method = this.service.downloadXLSXAll(true,3, this.lastDateyear, this.isyearinitial);
      }else{
        method = this.service.downloadXLSX(true, this.selectedZone, 3, this.lastDateyear, this.isyearinitial);
      }
    }
  
    method.pipe(takeUntil(this.destroy$)).subscribe(
      data  => {
        this.setLoading(false);
        downloadFile(data, 'Crowd_Monitoring_Report');
      },
      err => {
        this.showError('Error occurred while downloading trends data','Trends');
      }
    )
  }

  getChartHeight(): number {
    return window.innerHeight * 0.48;    
  }
  setBarPeople(value:any, day:any, id:string) {

    let xValues: any[];

    if (id === '24H') {
      xValues = day.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    } else if (id === '7D') {
      xValues = day.map((date: any) => formatDate(date, 'dd MMM yyyy', 'en-US'));
    } else if (id === '30D') {
      xValues = day.map((date: any) => formatDate(date, 'dd', 'en-US'));
    } else {
      xValues = day.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }

    if(id === '24H' && this.selectedZone != 3) {
    this.ChartOptionsBar = {
      chart: {
        height: this.getChartHeight(),
        width: '90%',
        type: "line",
        zoom: {
          enabled: false
        },
        toolbar: {
          show: false,
        }
      },
      tooltip: {
        marker: {
          show: false,
        },
        x: {
          show: false,
        },
        y: {
            formatter: undefined,
            title: {
                formatter: (fdsfd) => fdsfd,
            },
        },
        enabled: true,
        enabledOnSeries: undefined,
        shared: true
      },
      dataLabels: {
        enabled: false
      },
      series: [
        {
          type: 'column',
          data: value,
          name:'People Count',
        },
        {
          type: 'line',
          data: this.Tvalue,
          name: 'Threshold',
          color: '#EC5342',
        },

      ],
      xaxis: {
        categories: xValues.map((val, index) => index % 4 === 0 ? val : ''),
        title : {
          text: "Time",   
          offsetX: 0, 
          offsetY: 0,
          style: {
            fontSize:  '1rem',
            fontWeight:  500,
            fontFamily:  'IBM Plex Sans',
            color:  '#27251F'
          },
        }
      },
      stroke: {
        width: [0,1],
        curve: 'straight',
        colors: ['#7DCCFF', '#EC5342'],
      },
      legend: {
        show: false,
        markers: {
          width: 12,
          height: 1
        },
      },
      grid: {
        row: {
          opacity: 1
        }
      },
      yaxis: {
        title : {
          text: "People Count",
          style: {
            fontSize:  '1rem',
            fontWeight:  500,
            fontFamily:  'IBM Plex Sans',
            color:  '#27251F'
          }
        },
        min:0,
        tickAmount:5
      }
      
    };
    }else if(id === '24H' && this.selectedZone == 3){
      this.ChartOptionsBar = {
        chart: {
          height: this.getChartHeight(),
          width: '90%',
          type: "line",
          zoom: {
            enabled: false
          },
          toolbar: {
            show: false
          }
        },
        tooltip: {
          marker: {
            show: false,
          },
          x: {
            show: false
          },
          y: {
              formatter: undefined,
              title: {
                  formatter: (fdsfd) => fdsfd,
              },
          },
          enabled: true,
          enabledOnSeries: undefined,
          shared: false
        },
        dataLabels: {
          enabled: false
        },
        series: [
          {
            type: 'column',
            data: value,
            name: 'People Count'
          }
        ],
        xaxis: {
          categories: xValues.map((val, index) => index % 4 === 0 ? val : ''),
          title : {
            text: "Time",   
            offsetX: 0, 
            offsetY: 0,
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            },
          }
        },
        stroke: {
          width: [0,1],
          curve: 'straight',
          colors: ['#7DCCFF'],
        },
        legend: {
          show: false
        },
        grid: {
          row: {
            opacity: 1
          }
        },
        yaxis: {
          title : {
            text: "People Count",
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            }
          },
          min:0,
          tickAmount:5
        }
        
      };
    }else if(id === '30D' || id === '7D' && this.selectedZone != 3){
      this.ChartOptionsBar = {
        chart: {
          height: 370,
          width: '90%',
          type: "line",
          zoom: {
            enabled: false
          },
          toolbar: {
            show: false
          }
        },
        tooltip: {
          marker: {
            show: false,
          },
          x: {
            show: false
          },
          y: {
              formatter: undefined,
              title: {
                  formatter: (fdsfd) => fdsfd,
              },
          },
          enabled: true,
          enabledOnSeries: undefined,
          shared: true
        },
        dataLabels: {
          enabled: false
        },
        series: [
          {
            type: 'column',
            data: value,
            name: 'People Count Average'
          },
          {
            type: 'line',
            data: this.chartBenchmark,
            name: 'Threshold'
          }
  
        ],
        xaxis: {
          categories: xValues,
          title : {
            text: "Date",   
            offsetX: 0, 
            offsetY: 0,
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            },
          }
        },
        stroke: {
          width: [0,1],
          curve: 'stepline',
          colors: ['#7DCCFF','#E45D56']
        },
        legend: {
          show: false
        },
        grid: {
          row: {
            opacity: 1
          }
        },
        yaxis: {
          title : {
            text: "People Count Average",
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            }
          },
          min:0,
          tickAmount:5
        }
        
      };
    }else if(id === '30D' || id === '7D' && this.selectedZone == 3){
      this.ChartOptionsBar = {
        chart: {
          height: this.getChartHeight(),
          width: '90%',
          type: "line",
          zoom: {
            enabled: false
          },
          toolbar: {
            show: false
          }
        },
        tooltip: {
          marker: {
            show: false,
          },
          x: {
            show: false
          },
          y: {
              formatter: undefined,
              title: {
                  formatter: (fdsfd) => fdsfd,
              },
          },
          enabled: true,
          enabledOnSeries: undefined,
          shared: false
        },
        dataLabels: {
          enabled: false
        },
        series: [
          {
            type: 'column',
            data: value,
            name: 'People Count Average'
          }
        ],
        xaxis: {
          categories: xValues,
          title : {
            text: "Date",   
            offsetX: 0, 
            offsetY: 0,
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            },
          }
        },
        stroke: {
          width: [0,1],
          curve: 'straight',
          colors: ['#7DCCFF'],
        },
        legend: {
          show: false
        },
        grid: {
          row: {
            opacity: 1
          }
        },
        yaxis: {
          title : {
            text: "People Count Average",
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            }
          },
          min:0,
          tickAmount:5
        }
        
      };
    }
    else{
      if(this.selectedZone !=3){
        this.ChartOptionsBar = {
          chart: {
            height: 370,
            width: '90%',
            type: "line",
            zoom: {
              enabled: false
            },
            toolbar: {
              show: false
            }
          },
          tooltip: {
            marker: {
              show: false,
            },
            x: {
              show: false
            },
            y: {
                formatter: undefined,
                title: {
                    formatter: (fdsfd) => fdsfd,
                },
            },
            enabled: true,
            enabledOnSeries: undefined,
            shared: true
          },
          dataLabels: {
            enabled: false
          },
          series: [
            {
              type: 'column',
              data: value,
              name: 'People Count Average'
            },
            {
              type: 'line',
              data: this.chartBenchmarkYear,
              name: 'Threshold'
            }
          ],
          xaxis: {
            categories: xValues,
            title : {
              text: "Month",   
              offsetX: 0, 
              offsetY: 0,
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              },
            }
          },
          stroke: {
            width: [0,1],
            curve: 'stepline',
            colors: ['#7DCCFF','#E45D56']
          },
          legend: {
            show: false
          },
          grid: {
            row: {
              opacity: 1
            }
          },
          yaxis: {
            title : {
              text: "People Count Average",
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              }
            },
            min:0,
            tickAmount:5
          }
          
        };
      }else{
        this.ChartOptionsBar = {
          chart: {
            height: 370,
            width: '90%',
            type: "line",
            zoom: {
              enabled: false
            },
            toolbar: {
              show: false
            }
          },
          tooltip: {
            marker: {
              show: false,
            },
            x: {
              show: false
            },
            y: {
                formatter: undefined,
                title: {
                    formatter: (fdsfd) => fdsfd,
                },
            },
            enabled: true,
            enabledOnSeries: undefined,
            shared: false
          },
          dataLabels: {
            enabled: false
          },
          series: [
            {
              type: 'column',
              data: value,
              name: 'People Count Average'
            }
          ],
          xaxis: {
            categories: xValues,
            title : {
              text: "Month",   
              offsetX: 0, 
              offsetY: 0,
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              },
            }
          },
          stroke: {
            width: [0,1],
            curve: 'straight',
            colors: ['#7DCCFF'],
          },
          legend: {
            show: false
          },
          grid: {
            row: {
              opacity: 1
            }
          },
          yaxis: {
            title : {
              text: "People Count Average",
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              }
            },
            min:0,
            tickAmount:5
          }
          
        };
      }
    }
  }

  setBarAlarm(value:any, day:any, id:string) {
    let xValues: any[];

    if (id === '24H') {
      xValues = day.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    } else if (id === '7D') {
      xValues = day.map((date: any) => formatDate(date, 'dd MMM yyyy', 'en-US'));
    } else if (id === '30D') {
      xValues = day.map((date: any) => formatDate(date, 'dd', 'en-US'));
    } else {
      xValues = day.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }
    
    if(id === '24H') {
      this.ChartOptionsAlarm = {
        chart: {
          height: this.getChartHeight(),
          width: '90%',
          type: "line",
          zoom: {
            enabled: false
          },
          toolbar: {
            show: false,
          }
        },
        tooltip: {
          marker: {
            show: false,
          },
          x: {
            show: false,
          },
          y: {
              formatter: undefined,
              title: {
                  formatter: (fdsfd) => fdsfd,
              },
          },
          enabled: true,
          enabledOnSeries: undefined,
          shared: false
        },
        dataLabels: {
          enabled: false
        },
        series: [
          {
            type: 'column',
            data: value,
            name:'',
            color: '#E45D56'
          }
        ],
        xaxis: {
          categories: xValues,
          title : {
            text: "Time",   
            offsetX: 0, 
            offsetY: 0,
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            },
          }
        },
        stroke: {
          width: [0,1],
          curve: 'straight',
          colors: ['#E45D56'],
        },
        legend: {
          show: false
        },
        grid: {
          row: {
            opacity: 1
          }
        },
        yaxis: {
          title : {
            text: "Alarm Count",
            style: {
              fontSize:  '1rem',
              fontWeight:  500,
              fontFamily:  'IBM Plex Sans',
              color:  '#27251F'
            }
          },
          min:0,
          max:20,
          tickAmount: 5
        }
        
      };
      }else if(id === '30D' || id === '7D'){
        this.ChartOptionsAlarm = {
          chart: {
            height: this.getChartHeight(),
            width: '90%',
            type: "line",
            zoom: {
              enabled: false
            },
            toolbar: {
              show: false
            }
          },
          tooltip: {
            marker: {
              show: false,
            },
            x: {
              show: false
            },
            y: {
                formatter: undefined,
                title: {
                    formatter: (fdsfd) => fdsfd,
                },
            },
            enabled: true,
            enabledOnSeries: undefined,
            shared: false
          },
          dataLabels: {
            enabled: false
          },
          series: [
            {
              type: 'column',
              data: value,
              name: '',
              color: '#E45D56'
            }
          ],
          xaxis: {
            categories: xValues,
            title : {
              text: "Date",   
              offsetX: 0, 
              offsetY: 0,
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              },
            }
          },
          stroke: {
            width: [0,1],
            curve: 'straight',
            colors: ['#E45D56'],
          },
          legend: {
            show: false
          },
          grid: {
            row: {
              opacity: 1
            }
          },
          yaxis: {
            title : {
              text: "Alarm Count",
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              }
            },
            min:0,
            tickAmount:5,
            labels: {
              formatter: function(val) {
                return String(parseInt(val.toString()));
              }
            }
          }
          
        };
      }
      else{
        this.ChartOptionsAlarm = {
          chart: {
            height: this.getChartHeight(),
            width: '90%',
            type: "line",
            zoom: {
              enabled: false
            },
            toolbar: {
              show: false
            }
          },
          tooltip: {
            marker: {
              show: false,
            },
            x: {
              show: false
            },
            y: {
                formatter: undefined,
                title: {
                    formatter: (fdsfd) => fdsfd,
                },
            },
            enabled: true,
            enabledOnSeries: undefined,
            shared: false
          },
          dataLabels: {
            enabled: false
          },
          series: [
            {
              type: 'column',
              data: value,
              name: '',
              color: '#E45D56'
            }
          ],
          xaxis: {
            categories: xValues,
            title : {
              text: "Month",   
              offsetX: 0, 
              offsetY: 0,
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              },
            }
          },
          stroke: {
            width: [0,1],
            curve: 'straight',
            colors: ['#E45D56'],
          },
          legend: {
            show: false
          },
          grid: {
            row: {
              opacity: 1
            }
          },
          yaxis: {
            title : {
              text: "Alarm Count",
              style: {
                fontSize:  '1rem',
                fontWeight:  500,
                fontFamily:  'IBM Plex Sans',
                color:  '#27251F'
              }
            },
            min:0,
            tickAmount:5,
            labels: {
              formatter: function(val) {
                return String(parseInt(val.toString()));
              }
            }
          }
        };
  
      }
  }

}
