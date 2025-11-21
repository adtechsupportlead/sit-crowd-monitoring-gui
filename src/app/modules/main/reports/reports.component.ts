import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef, HostListener, AfterViewInit   } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { addMonths, getDaysInMonth, parseISO } from 'date-fns';
import { ReportsService } from './reports.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import autoTable from 'jspdf-autotable';
import { switchMap, takeUntil } from 'rxjs/operators';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from 'src/app/app.service';
import { DatePipe, formatDate } from '@angular/common';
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
  ApexFill,
  ApexPlotOptions,
  ApexAnnotations,
} from "ng-apexcharts";
import { FormBuilder, FormGroup } from '@angular/forms';
import { TrendsService } from '../trends/trends.service';
import { forkJoin, of } from 'rxjs';

export type ChartOptions = {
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
};

export type ChartOptionsSmartSensors = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis:ApexYAxis;
  dataLabels: ApexDataLabels;
  legend:ApexLegend;
  grid: ApexGrid;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  responsive: ApexResponsive[];
  plotOptions: ApexPlotOptions;
  annotations: ApexAnnotations;
};

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
  providers: [DatePipe]
})
export class ReportsComponent extends BasicComponent implements OnInit,AfterViewInit {

  chartOptions: ChartOptions;
  public chartOptions1: Partial<ChartOptionsSmartSensors>;
  chartOptions2:  Partial<ChartOptionsSmartSensors>;
  chartOptions3:  Partial<ChartOptionsSmartSensors>;
  chartOptions4:  Partial<ChartOptionsSmartSensors>;
  chartOptions5:  Partial<ChartOptionsSmartSensors>;
  chartOptions6:  Partial<ChartOptionsSmartSensors>;
  chartOptions7:  Partial<ChartOptionsSmartSensors>;
  chartOptions8:  Partial<ChartOptionsSmartSensors>;
  @ViewChild('chartContainer', { static: false }) chartContainer: ElementRef;
  @ViewChild('chartContainer1', { static: false }) chartContainer1: ElementRef;
  @ViewChild('chartContainer2', { static: false }) chartContainer2: ElementRef;
  @ViewChild('chartContainer3', { static: false }) chartContainer3: ElementRef;
  @ViewChild('chartContainer4', { static: false }) chartContainer4: ElementRef;
  @ViewChild('chartContainer5', { static: false }) chartContainer5: ElementRef;
  @ViewChild('chartContainer6', { static: false }) chartContainer6: ElementRef;
  @ViewChild('chartContainer7', { static: false }) chartContainer7: ElementRef;
  @ViewChild('chartContainer8', { static: false }) chartContainer8: ElementRef;
  selectedMonth: any = null;
  selectedValue = 'one';
  selectedReportType = 'op1';
  max:any = 0;
  daily: any;
  table = [];
  xAxis = [];
  dates = [];
  chartValue = [];
  dataLoaded: boolean;
  uniqueCount: any = 0;
  chartCountValue = [];
  formatteddates: any;
  firstDate: any;
  lastDate: any;
  randomNumber: any;
  monthlyYear: number;
  formattedDateRanges: string[];
  avgPeakLoad: any = 0;
  xAxixTitle: string;
  yearOne: number;
  yearTwo: number;
  yearThree: any;
  chartOne = [];
  chartTwo= [];
  chartThree= [];
  benchmarkList= [];
  benchmarkListDaily: any[];
  datedaily: any;
  userSelectMonth: string;
  userSelectYear: number;
  printId: number = 1;
  chartheight: number;
  peakloadYaxis: string;
  countYaxis: string;
  loading:boolean = false;
  isVisible: boolean;
  public radioButtonReactiveForm: FormGroup;
  tableHead: string[];
  header: string;
  downloadheader: any;
  isLoadingData: boolean;
  id: string = "24H";
  selectedZone: any = 0;
  currentDate = new Date();
  selectedDate: any = formatDate(this.currentDate, 'yyyy-MM-dd', 'en-US');
  selectedYear: any;
  isthistime: any;
  lastDayOfMonth: string;
  selectedYearOnly: any;
  isthistimeyear: boolean;
  firstDateyear: string;
  lastDateyear: string;
  peopleCountValue: any = [];
  peopleCountDateTime: any = [];
  emptyPeopledata: any;
  Tvalue: any[];
  chartBenchmark: any[];
  chartBenchmarkYear: any[];
  alarmCountValue: any;
  alarmCountDateTime: any;
  emptyAlarmdata: boolean;
  selectedDateNewFormat: string;
  formattedMonth: string;
  ismonthinitial: boolean;
  zoneName: string;
  min: any = 0;
  isCompleted: boolean;
  dailyxValues: any[];
  avg: any = 0;
  vistorsValues= [];
  vistorsCapacity: any;
  eventHallValues= [];
  eventHallCapacity: any;
  studentCenterValues= [];
  studentCenterCapacity: any;
  w5CorridorTwoValues= [];
  w5CorridorTwoCapacity: any;
  w5CorridorOneValues= [];
  w5CorridorOneCapacity: any;
  eventHallCorridorValues= [];
  eventHallCorridorCapacity: any;
  foodCourtValues= [];
  foodCourtCapacity: any;
  libraryValues= [];
  libraryCapacity: any;
  loader: boolean;
  xAxisLabels =['00:00','','02:00','','04:00','','06:00','','08:00','','10:00','','12:00','','14:00','','16:00','','18:00','','20:00','','22:00',''];
  public now: Date = new Date();
  nowHour = this.now.setMinutes(0);
  corridorLevelOneCapacity: any;
  corridorLevelOneValues= [];
  corridorLevelTwoCapacity: any;
  corridorLevelTwoValues= [];
  multipurposeLevelTwoCapacity: any;
  multipurposeLevelTwoValues= [];
  auditoriumCapacity: any;
  auditoriumValues= [];
  auditoriumFunctionAreaCapacity: any;
  auditoriumFunctionAreaValues= [];
  auditoriumFunctionAreaLevelCapacity: any;
  auditoriumFunctionAreaLevelValues= [];
  multipurposeLevelFiveCapacity: any;
  multipurposeLevelFiveValues= [];
  foodCourt1Capacity: any;
  foodCourt1Values= [];
  isCurrentWeek: boolean = false;
  test: boolean = false;
  selectedDay: any;

  constructor(
    public service: TrendsService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService,
    private datePipe: DatePipe,
    private fb: FormBuilder) {
      super(toast,dialog,appService);
   }

  ngOnInit(): void {
    this.setBarPeople(this.peopleCountValue, this.peopleCountDateTime, this.id);
    this.radioButtonReactiveForm = this.fb.group({
      radioStatus: ["PDF"],
    }); 
    this.getWesttZone();
  }

  onChangeDate(date){
    this.selectedDate = formatDate(date, 'yyyy-MM-dd', 'en-US');
  }

  onChangeMonth(monthth){
    this.formattedMonth = this.datePipe.transform(monthth, 'MMMM');
    this.selectedMonth = this.formattedMonth.charAt(0).toUpperCase() + this.formattedMonth.slice(1).toLowerCase();
    this.selectedYear = formatDate(monthth, 'yyyy', 'en-US');
    this.firstDate = formatDate(monthth, 'yyyy-MM-01', 'en-US');

    const lastDayOfMonthDate = new Date(monthth.getFullYear(), monthth.getMonth() + 1, 0);
    this.lastDayOfMonth = formatDate(lastDayOfMonthDate, 'yyyy-MM-dd', 'en-US');
  }

  onChangeYear(year){
    this.firstDateyear = formatDate(year, 'yyyy-01-01', 'en-US');
    this.lastDateyear = formatDate(year, 'yyyy-12-31', 'en-US');
    this.selectedYearOnly = formatDate(year, 'yyyy', 'en-US');
  }

  onRadioChange() {
    this.selectedDay = null; 
  }

  disableFutureDates = (current: Date): boolean => {
    return current && current > new Date();
  };

  disableInvalidDates = (current: Date): boolean => {
    if (!this.selectedMonth) {
      return true; 
    }

    const daysInMonth = getDaysInMonth(this.selectedMonth);
    const selectedMonthValue = this.selectedMonth.getMonth();

    return current.getMonth() !== selectedMonthValue || current.getDate() > daysInMonth;
  };

  disableNonMondays = (current: Date): boolean => {
    return current && current.getDay() !== 1; 
  };

  async dataloading(){
    this.loading = true;
    this.setLoading(false);
    this.generateZoneName();
  
    let method;
    let benchmarkDataObservable;
    let methodObservable;
    if(this.selectedReportType == 'op1'){
      if(this.id == '24H'){
            if (this.selectedZone == 3) {
                method = this.service.getDayAllPeopleCount(this.selectedDate);
                this.getDailyCountMaxOverall(this.selectedDate);
              } else {
                method = this.service.getDayZonePeopleCount(this.selectedZone, this.selectedDate);
                benchmarkDataObservable = this.getTvalue(this.selectedZone, this.selectedDate);
                this.getDailyCountMax(this.selectedZone, this.selectedDate);
              }
                methodObservable = method;
            this.xAxixTitle = "Hour";
            this.tableHead = ['HOUR', `MAX PEOPLE COUNT ${this.zoneName} `];
            this.downloadheader = "Daily";
        }else if(this.id == '30D'){
            const monthNumber = this.getMonthNumber(this.selectedMonth);
            if (this.selectedZone == 3) {
              method = this.service.getMonthAllPeopleCount(monthNumber, this.selectedYear, false);
              this.getMonthlyCountMaxOverall(monthNumber, this.selectedYear, false);
            } else {
              method = this.service.getMonthZonePeopleCount(this.selectedZone, monthNumber, this.selectedYear, false);
              benchmarkDataObservable = this.getChartBenchmarkData(this.selectedZone, this.firstDate, this.lastDayOfMonth);
              this.getMonthlyCountMax(this.selectedZone, monthNumber, this.selectedYear, false);
            }
            methodObservable = method;
            //this.getMonthlyMax(year);
            this.xAxixTitle = "DATE";
            this.tableHead = ['DATE', `MAX PEOPLE COUNT ${this.zoneName} `];
            this.downloadheader = "Monthly";
        }else {
            if (this.selectedZone == 3) {
              method = this.service.getYearAllPeopleCount(this.selectedYearOnly, false);
              this.getyearlyCountMaxOverall(this.selectedYearOnly, false);
            } else {
              method = this.service.getYearZonePeopleCount(this.selectedZone, this.selectedYearOnly, false);
              benchmarkDataObservable = this.getChartBenchmarkYearData(this.selectedZone, this.firstDateyear, this.lastDateyear);
              this.getyearlyCountMax(this.selectedZone, this.selectedYearOnly, false);
            }
            methodObservable = method;
            //this.getYearlyrMax(yearF, yearL);
            this.xAxixTitle = "MONTH";
            this.tableHead = ['MONTH', `MAX PEOPLE COUNT ${this.zoneName} `];
            this.downloadheader = "Yearly";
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
              this.setBarPeople(this.peopleCountValue, this.peopleCountDateTime, this.id)
             
              this.emptyPeopledata = this.peopleCountValue.every(value => value === 0);
              this.setLoading(false);
              this.isLoadingData = false;

               
              if(this.printId ==1){
                setTimeout(() => {
                  this.generatePDF();
                }, 2000);
              }else{
                if(this.radioButtonReactiveForm.value.radioStatus == 'PDF'){
                  setTimeout(() => {
                    this.generatePDF();
                  }, 2000);
                }else{
                  setTimeout(() => {
                    this.saveDataInCSV();
                  }, 1500);
                }
              }
            },
            err => {
              this.showError('Unable to retrieve people count trends data', 'Trends');
              this.isLoadingData = false;
            }
          );
        }
    }else if(this.selectedReportType == 'op2'){
       if (this.id == '24H') {
          if (this.selectedZone == 3){
            method = this.service.getDayAllAlarmCount(this.selectedDate);
            this.getDailyAlarmMaxOverall(this.selectedDate);
          }
          else {
            method = this.service.getDayZoneAlarmCount(this.selectedZone, this.selectedDate);
            this.getDailyAlarmMax(this.selectedZone, this.selectedDate);
          }
          this.xAxixTitle = "DATE";
          this.tableHead = ['DATE', `${this.zoneName} `];
          this.downloadheader = "Monthly";

        }else if (this.id == '30D') {
          const monthNumber = this.getMonthNumber(this.selectedMonth);
          if (this.selectedZone == 3){
            method = this.service.getMonthAllAlarmCount(monthNumber,this.selectedYear,false);
            this.getMonthlyAlarmMaxOverall(monthNumber,this.selectedYear,false);
          }
          else {
            method = this.service.getMonthZoneAlarmCount(this.selectedZone, monthNumber,this.selectedYear,false);
            this.getMonthlyAlarmMax(this.selectedZone, monthNumber,this.selectedYear,false);
          }
          this.xAxixTitle = "DATE";
          this.tableHead = ['DATE', `${this.zoneName} `];
          this.downloadheader = "Monthly";
        }
    
        else {
          if (this.selectedZone == 3){
            method = this.service.getYearAllAlarmCount(this.selectedYearOnly,false);
            this.getyearlyAlarmMaxOverall(this.selectedYearOnly,false);
          }
          else {
            method = this.service.getYearZoneAlarmCount(this.selectedZone, this.selectedYearOnly,false);
            this.getyearlyAlarmMax(this.selectedZone, this.selectedYearOnly,false);
          }
          this.xAxixTitle = "MONTH";
          this.tableHead = ['MONTH', `${this.zoneName} `];
          this.downloadheader = "Yearly";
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
            if(this.printId ==1){
              setTimeout(() => {
                this.generatePDF();
              }, 2000);
            }else{
              if(this.radioButtonReactiveForm.value.radioStatus == 'PDF'){
                setTimeout(() => {
                  this.generatePDF();
                }, 2000);
              }else{
                setTimeout(() => {
                  this.saveDataInCSV();
                }, 1500);
              }
            }
          },
          err => {
            this.showError('Unable to retrieve alarm count trends data','Trends');
          }
        )
    }else{
      if (this.selectedZone == 4){
        this.isCurrentWeek = this.isMondayOfThisWeek(this.selectedDate);
         await this.getWesttZone();
      }else if(this.selectedZone == 5){
        this.isCurrentWeek = this.isMondayOfThisWeek(this.selectedDate);
         await this.getEastZone();
      }
      
      this.downloadheader = "Smart_Sensor";
      if(this.printId ==1){ 
        await this.delay(1000); 
        await this.generatePDF();
      }else{
        if(this.radioButtonReactiveForm.value.radioStatus == 'CSV'){
          this.saveDataInCSV();
          this.loading = false;

        }else{
          await this.delay(1000); 
          await this.generatePDF();
        }
      }
    }
  }

  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  isMondayOfThisWeek(date: Date): boolean {
    const selectedDate = new Date(date);
    const today = new Date();
  
    const currentWeekMonday = new Date(today);
    currentWeekMonday.setDate(today.getDate() - today.getDay() + 1); 
  
    return (
      selectedDate.getDate() === currentWeekMonday.getDate() &&
      selectedDate.getMonth() === currentWeekMonday.getMonth() &&
      selectedDate.getFullYear() === currentWeekMonday.getFullYear()
    );
  }

  async getWesttZone() {
    try{
      const res = await this.service.getWestZone(this.selectedDate).pipe(takeUntil(this.destroy$)).toPromise();
    
          this.libraryCapacity=res[0]?.capacity;
          this.foodCourtCapacity=res[1]?.capacity;
          this.eventHallCorridorCapacity=res[2]?.capacity;
          this.w5CorridorOneCapacity=res[3]?.capacity;
          this.w5CorridorTwoCapacity=res[4]?.capacity;
          this.studentCenterCapacity=res[5]?.capacity;
          this.eventHallCapacity=res[6]?.capacity;
          this.vistorsCapacity=res[7]?.capacity;

        res.forEach(zoneData => {
          const zoneName = zoneData.area;
          const intensityDict = this.reorderIntensityDictKeys(zoneData.intensityDict);
          const seriesData = [];
          let conditionMet = false;
          if(this.isCurrentWeek){
            Object.keys(intensityDict).forEach(day => {
              const shortDayName = this.getShortDayName(day);
              const data = intensityDict[day].map((value, index) => {
                if (day === formatDate(new Date(), 'EEEE', 'en') && index === Math.floor(new Date().getHours())) {
                  conditionMet = true;
                  return -100000
                }
                else if (day === formatDate(new Date(), 'EEEE', 'en')) {
                  if(!conditionMet){
                    return value
                  }else{
                    if(value==0){
                      //return -0.5
                      return -100000
                      }
                    }
                    //return (-value)
                    return -100000
                  
                }
                else if(conditionMet && day !== formatDate(new Date(), 'EEEE', 'en')) {
                  conditionMet = true;
                  return value
                  
                }else{
                  if(value==0){
                    //return -0.5
                    return -100000
                  }
                // return -value
                return -100000
                }
              });
              seriesData.push({
                name: shortDayName,
                data:  data
              });
            });
          }else{
            Object.keys(intensityDict).forEach(day => {
              const shortDayName = this.getShortDayName(day);
              const data = intensityDict[day].map((value, index) => {
                return value;
              });
              seriesData.push({
                name: shortDayName,
                data:  data
              });
            });
          }
          switch (zoneName) {
            case 'Library':
              this.libraryValues = seriesData;
              break;
            case 'Food Court 1':
              this.foodCourtValues = seriesData;
              break;
            case 'Event Hall Corridor':
              this.eventHallCorridorValues = seriesData;
              break;
            case 'W5 Corridor-1':
              this.w5CorridorOneValues = seriesData;
              break;
            case 'W5 Corridor-2':
              this.w5CorridorTwoValues = seriesData;
              break;
            case 'Students Activities Center':
              this.studentCenterValues = seriesData;
              break;
            case 'Event Hall':
              this.eventHallValues = seriesData;
              break;
            case 'Visitor & Student Service Center':
              this.vistorsValues = seriesData;
              break;
          }
        });
        this.setChartOptions();
        this.loader = false;
      }catch (err){
        this.showError('Unable to retrieve smart sensor data','Smart Sensors');
      }
  }

  async getEastZone() {
    try{
      const res = await this.service.getEastZone(this.selectedDate).pipe(takeUntil(this.destroy$)).toPromise();
      
          this.foodCourt1Capacity=res[0]?.capacity;
          this.corridorLevelOneCapacity=res[1]?.capacity;
          this.corridorLevelTwoCapacity=res[2]?.capacity;
          this.multipurposeLevelTwoCapacity=res[3]?.capacity;
          this.auditoriumCapacity=res[4]?.capacity;
          this.auditoriumFunctionAreaCapacity=res[5]?.capacity;
          this.auditoriumFunctionAreaLevelCapacity=res[6]?.capacity;
          this.multipurposeLevelFiveCapacity=res[7]?.capacity;

          res.forEach(zoneData => {
            const zoneName = zoneData.area;
            const intensityDict = this.reorderIntensityDictKeys(zoneData.intensityDict);
            const seriesData = [];
            let conditionMet = false;
            if(this.isCurrentWeek){
              Object.keys(intensityDict).forEach(day => {
                const shortDayName = this.getShortDayName(day);
                const data = intensityDict[day].map((value, index) => {
                  if (day === formatDate(new Date(), 'EEEE', 'en') && index === Math.floor(new Date().getHours())) {
                    conditionMet = true;
                    return -100000
                  }
                  else if (day === formatDate(new Date(), 'EEEE', 'en')) {
                    if(!conditionMet){
                      return value
                    }else{
                      if(value==0){
                        //return -0.5
                        return -100000
                        }
                      }
                      //return (-value)
                      return -100000
                    
                  }
                  else if(conditionMet && day !== formatDate(new Date(), 'EEEE', 'en')) {
                    conditionMet = true;
                    return value
                    
                  }else{
                    if(value==0){
                      //return -0.5
                      return -100000
                    }
                  // return -value
                  return -100000
                  }
                });
                seriesData.push({
                  name: shortDayName,
                  data:  data
                });
              });
            }else{
              Object.keys(intensityDict).forEach(day => {
                const shortDayName = this.getShortDayName(day);
                const data = intensityDict[day].map((value, index) => {
                  return value;
                });
                seriesData.push({
                  name: shortDayName,
                  data:  data
                });
              });
            }
            switch (zoneName) {
              case 'Food Court 2':
                this.foodCourt1Values = seriesData;
                break;
              case 'Corridor to LT Level 1':
                this.corridorLevelOneValues = seriesData;
                break;
              case 'Corridor to LT Level 2':
                this.corridorLevelTwoValues = seriesData;
                break;
              case 'Multipurpose Hall Level 2':
                this.multipurposeLevelTwoValues = seriesData;
                break;
              case 'Auditorium':
                this.auditoriumValues = seriesData;
                break;
              case 'Auditorium : Pre-Function Area L2':
                this.auditoriumFunctionAreaValues = seriesData;
                break;
              case 'Auditorium : Pre-Function Area L3':
                this.auditoriumFunctionAreaLevelValues = seriesData;
                break;
              case 'Multipurpose Hall Level 4':
                this.multipurposeLevelFiveValues = seriesData;
                break;
            }
          });
          this.setChartOptions2();
          this.loader = false;
        } catch (err){
        this.showError('Unable to retrieve people counting camera data','Cameras');
      }
  }

  reorderIntensityDictKeys(intensityDict) {
    const orderedDays = ['Sunday', 'Saturday', 'Friday', 'Thursday', 'Wednesday', 'Tuesday', 'Monday'];
    const reorderedDict = {};
  
    orderedDays.forEach(day => {
      if (intensityDict.hasOwnProperty(day)) {
        reorderedDict[day] = intensityDict[day];
      }
    });
  
    return reorderedDict;
  }

  getShortDayName(longDayName: string): string {
    let baseDate;

    if (this.isCurrentWeek) {
        baseDate = new Date(); 
    } else {
        baseDate = new Date(this.selectedDate); 
    }

    let daysToSubtract = baseDate.getDay() - 1;
    if (daysToSubtract < 0) daysToSubtract += 7;
    baseDate.setDate(baseDate.getDate() - daysToSubtract);

    let targetDayIndex = this.getDayIndex(longDayName); 
    let daysToAdd = targetDayIndex; 
    baseDate.setDate(baseDate.getDate() + daysToAdd);

    let day = baseDate.getDate();
    let month = baseDate.toLocaleString('default', { month: 'short' });
    let dayName = this.getDayName(baseDate.getDay());

    return `${day.toString().padStart(2, '0')} ${month} - ${dayName}`;
}

  getDayIndex(longDayName: string): number {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday','Sunday'];
    return days.findIndex(day => day.toLowerCase() === longDayName.toLowerCase());
  }

  getDayName(dayIndex: number): string {
    const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return shortDays[dayIndex];
  }

  getyearlyAlarmMax(selectedZone: any, selectedYearOnly: any, arg2: boolean) {
    this.service.getyearlyAlarmMax(selectedZone, selectedYearOnly,arg2).pipe(takeUntil(this.destroy$)).subscribe(
          res  => { 
            this.max = res.max;
            this.min = res.min;
            this.avg= res.avg;
          },
          err => {
            this.showError('Unable to retrieve Calculations');
          }
        )
  }

  getyearlyAlarmMaxOverall(selectedYearOnly: any, arg1: boolean) {
    this.service.getyearlyAlarmMaxOverall(selectedYearOnly, arg1).pipe(takeUntil(this.destroy$)).subscribe(
          res  => { 
            this.max = res.max;
            this.min = res.min;
            this.avg= res.avg;
          },
          err => {
            this.showError('Unable to retrieve Calculations');
          }
        )
  }

  getMonthlyAlarmMax(selectedZone: any, monthNumber: number, selectedYear: any, arg3: boolean) {
    this.service.getMonthlyAlarmMax(selectedZone, monthNumber,selectedYear,arg3).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }
  
  getMonthlyAlarmMaxOverall(monthNumber: number, selectedYear: any, arg2: boolean) {
    this.service.getMonthlyAlarmMaxOverall(monthNumber, selectedYear,arg2).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }

  getDailyAlarmMax(selectedZone: any, selectedDate: any) {
    this.service.getDailyAlarmMax(selectedZone, selectedDate).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }

  getDailyAlarmMaxOverall(selectedDate: any) {
    this.service.getDailyAlarmMaxOverall(selectedDate).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }
  getyearlyCountMaxOverall(selectedYearOnly: any, arg1: boolean) {
    this.service.getyearlyCountMaxOverall(selectedYearOnly,arg1).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }

  getMonthlyCountMaxOverall(monthNumber: number, selectedYear: any, arg2: boolean) {
    this.service.getMonthlyCountMaxOverall(monthNumber,selectedYear,arg2).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }

  getMonthlyCountMax(selectedZone: any, monthNumber: number, selectedYear: any, arg3: boolean) {
    this.service.getMonthlyCountMax(selectedZone,monthNumber,selectedYear,arg3).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }
  getyearlyCountMax(selectedZone: any, selectedYearOnly: any, arg2: boolean) {
    this.service.getyearlyCountMax(selectedZone,selectedYearOnly,arg2).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }
  getDailyCountMaxOverall(selectedDate: any) {
    this.service.getDailyCountMaxOverall(selectedDate).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }
  getDailyCountMax(selectedZone: any, selectedDate: any) {
    this.service.getDailyCountMax(selectedZone,selectedDate).pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.max = res.max;
        this.min = res.min;
        this.avg= res.avg;
      },
      err => {
        this.showError('Unable to retrieve Calculations');
      }
    )
  }

  download(){
    if(this.selectedReportType == 'op3'){
      this.isVisible = false;
      this.printId = 2;
      this.dataloading();
    } else {
      this.isVisible = true;
    }
    
  }

  public async saveDataInCSV() {
    let csvContent ;
    if(this.selectedReportType == 'op1'){  
      csvContent = this.exportCSVForCrowdData();
    }else if(this.selectedReportType == 'op2'){ 
      csvContent = this.exportCSVForAlarmData();
    }else if(this.selectedReportType == 'op3'){
      // Smart Sensors report - for CSV we can create a summary or skip
      csvContent = "Smart Sensors data export not available in CSV format. Please use PDF export.";
    }
      var hiddenElement = document.createElement("a");
      hiddenElement.href =
      "data:text/csv;charset=utf-8," + encodeURI(csvContent);
      hiddenElement.target = "_blank";
      hiddenElement.download = `${this.generateFileName()}.csv`;
      hiddenElement.click();
      this.isVisible = false;
      this.loading = false;
  }

  handleOk(): void {
    this.isVisible = false;
    this.printId = 2;
    this.dataloading();
  }
  handleCancel(): void {
    this.isVisible = false;
  }

  preview(){
    this.printId = 1;
    this.dataloading();
  }

  exportCSVForCrowdData():string{
    let title: any;
    let xValues: any[];
    let tableData = [];
    if(this.id=='24H'){
      const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
      const selecte = new Date(this.selectedDate);
      const day = String(selecte.getDate()).padStart(2, '0');
      const month = monthNames[selecte.getMonth()];
      const year = selecte.getFullYear();
      const formattedDates = `${day} ${month} ${year}`;
      title = `CROWD MONITORING FOR THE DAY ( ${formattedDates})`;
      xValues = this.peopleCountDateTime.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    } else if(this.id == '30D'){
      title = `CROWD MONITORING FOR THE MONTH ( ${this.selectedMonth})`;
      xValues = this.peopleCountDateTime.map((date: any) => formatDate(date, 'dd-MM-yyyy', 'en-US'));
    }else{
      title = `CROWD MONITORING FOR YEAR ( ${this.selectedYearOnly})`;
      xValues = this.peopleCountDateTime.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }

    tableData = xValues.map((date: string, index: number) => [
      date,                         
      this.peopleCountValue[index] || ''    
    ]);

    if (tableData.length == 0) {
      return '';
    }

    const headers = this.tableHead || ['Date','Count Value'];
    let csvContent = title + '\n' + '\n' +headers.join(',') + '\n';

    tableData.forEach(row => {
        csvContent += row.join(',') + '\n';
    });

    return csvContent;
  }

  exportCSVForAlarmData():string{
    let title: any;
    let xValues: any[];
    let tableData = [];
    if(this.id=='24H'){
      const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
      const selecte = new Date(this.selectedDate);
      const day = String(selecte.getDate()).padStart(2, '0');
      const month = monthNames[selecte.getMonth()];
      const year = selecte.getFullYear();
      const formattedDates = `${day} ${month} ${year}`;
      title = `ALARM TRENDS FOR THE DAY ( ${formattedDates})`;
      xValues = this.alarmCountDateTime.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    } else if(this.id == '30D'){
      title = `ALARM TRENDS FOR THE MONTH ( ${this.selectedMonth} ${this.selectedYear})`;
      xValues = this.alarmCountDateTime.map((date: any) => formatDate(date, 'dd-MM-yyyy', 'en-US'));
    }else{
      title = `ALARM TRENDS FOR YEAR ( ${this.selectedYearOnly})`;
      xValues = this.alarmCountDateTime.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }
    
    tableData = xValues.map((date: string, index: number) => [
      date,                         
      this.alarmCountValue[index] || ''    
    ]);

    if (tableData.length == 0) {
      return '';
    }

    const headers = this.tableHead || ['Date', 'Count Value'];
    let csvContent = title + '\n' + '\n' +headers.join(',') + '\n';

    tableData.forEach(row => {
        csvContent += row.join(',') + '\n';
    });

    return csvContent;
  }

  async getTvalue(loc: number, startdate: string) {

    this.Tvalue = [];

    await this.service
      .getBenchmarkCopnfigDay(loc, startdate)
      .then((data) => {
        this.Tvalue = Array(96).fill(data);
      });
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

  
  setBarAlarm(value:any, day:any, id:string) {
    let xValues: any[];

    if (id === '24H') {
      xValues = day.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    }else if (id === '30D') {
      xValues = day.map((date: any) => formatDate(date, 'dd', 'en-US'));
    } else {
      xValues = day.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }
    
    if(id === '24H') {
      this.chartOptions = {
        chart: {
          height: this.getChartHeight(),
          width: '100%',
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
        this.chartOptions = {
          chart: {
            height: this.getChartHeight(),
            width: '100%',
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
        this.chartOptions = {
          chart: {
            height: this.getChartHeight(),
            width: '100%',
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

  getChartHeight(): number {
    return window.innerHeight * 0.75;    
  }

  getChartHeightSmart(): number {
    return window.innerHeight * 0.5;    
  }

  setBarPeople(value:any, day:any, id:string) {
    let xValues: any[];

    if (id === '24H') {
      xValues = day.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
    } else if (id === '30D') {
      xValues = day.map((date: any) => formatDate(date, 'dd', 'en-US'));
    } else {
      xValues = day.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
    }

    if(id === '24H' && this.selectedZone != 3) {
    this.chartOptions = {
      chart: {
        height: this.getChartHeight(),
        width: '100%',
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
      this.chartOptions = {
        chart: {
          height: this.getChartHeight(),
          width: '100%',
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
    }else if(id === '30D' && this.selectedZone != 3){
      this.chartOptions = {
        chart: {
          height: this.getChartHeight(),
          width: '100%',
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
    }else if(id === '30D' && this.selectedZone == 3){
      this.chartOptions = {
        chart: {
          height: this.getChartHeight(),
          width: '100%',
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
    }else{
      if(this.selectedZone !=3){
        this.chartOptions = {
          chart: {
            height: this.getChartHeight(),
            width: '100%',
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
        this.chartOptions = {
          chart: {
            height: this.getChartHeight(),
            width: '100%',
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

  async generatePDF() {
    await this.waitForChartRender();
    const pdf = new jsPDF('p', 'mm', 'a4');
    const leftMargin = 10; 
    const rightMargin = 10;
    if(this.selectedReportType == 'op1'){

      await this.addPowerChart(pdf, leftMargin, rightMargin);
      this.addHeader(pdf,leftMargin,rightMargin);
      this.addTimePeriodCrowdData(pdf,leftMargin,rightMargin);
      this.addLine(pdf, leftMargin, rightMargin, 280);
      this.secondPageHeader(pdf, leftMargin, rightMargin);
  
      //pdf.addPage();
      //this.addLine(pdf, leftMargin, rightMargin, 280);

    }else if(this.selectedReportType == 'op2') {
      await this.addPowerChart(pdf, leftMargin, rightMargin);
      this.addHeader(pdf,leftMargin,rightMargin);
      this.addTimePeriodAlarmData(pdf,leftMargin,rightMargin);
      this.addLine(pdf, leftMargin, rightMargin, 280);
      this.secondPageHeader(pdf, leftMargin, rightMargin);
    }else if(this.selectedReportType == 'op3') {
      this.addHeader(pdf,leftMargin,rightMargin);
      this.addTimePeriodSmartData(pdf,leftMargin,rightMargin);
      await this.addSmartSensor1Chart(pdf, leftMargin, rightMargin);
      this.addLine(pdf, leftMargin, rightMargin, 280);
      pdf.addPage();
      await this.addSmartSensor2Chart(pdf, leftMargin, rightMargin);
      await this.addSmartSensor3Chart(pdf, leftMargin, rightMargin);
      pdf.addPage();
      await this.addSmartSensor4Chart(pdf, leftMargin, rightMargin);
      await this.addSmartSensor5Chart(pdf, leftMargin, rightMargin);
      pdf.addPage();
      await this.addSmartSensor6Chart(pdf, leftMargin, rightMargin);
      await this.addSmartSensor7Chart(pdf, leftMargin, rightMargin);
      pdf.addPage();
      await this.addSmartSensor8Chart(pdf, leftMargin, rightMargin);
    }

    const totalPages = pdf.getNumberOfPages();
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
     const formattedDates = `${day} ${month} ${year}`;
    const formattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const footerText = `This PDF was generated on ${formattedDates} ${formattedTime}`;

    for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(10);
        pdf.setTextColor(125, 137, 147);
        if(i != 1){
          pdf.setTextColor(153, 0, 0);
          pdf.text(`Report NO: ${this.randomNumber}`, 156, 10);
          pdf.setTextColor(125, 137, 147);
        }
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        this.addLine(pdf, leftMargin, rightMargin, 280);

        pdf.text(`Page ${i} of ${totalPages}`, pageWidth - rightMargin - 20, pageHeight - 10);
     
        pdf.text(footerText, leftMargin, pageHeight - 10);
    }
    const pdfData = pdf.output('blob');
    const pdfUrl = URL.createObjectURL(pdfData);
  
    if(this.printId==1){
      this.loading = false;
      console.log("preview");
      window.open(pdfUrl, '_blank', 'width=800,height=600');
    }else{
      this.loading = false;
      pdf.save(`${this.generateFileName()}.pdf`);
    }    
  }

  private getChartImage(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (this.chartContainer && this.chartContainer.nativeElement) {
        html2canvas(this.chartContainer.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart1Image(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (this.chartContainer1 && this.chartContainer1.nativeElement) {
        html2canvas(this.chartContainer1.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image1/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart2Image(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (this.chartContainer2 && this.chartContainer2.nativeElement) {
        html2canvas(this.chartContainer2.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image2/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart3Image(): Promise<string> {
    //console.log(this.test, "3");
    return new Promise((resolve, reject) => {
      if (this.chartContainer3 && this.chartContainer3.nativeElement) {
        html2canvas(this.chartContainer3.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image3/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart4Image(): Promise<string> {
   // console.log(this.test, "4");
    return new Promise((resolve, reject) => {
      if (this.chartContainer4 && this.chartContainer4.nativeElement) {
        html2canvas(this.chartContainer4.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image4/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart5Image(): Promise<string> {
    //console.log(this.test, "5");
    return new Promise((resolve, reject) => {
      if (this.chartContainer5 && this.chartContainer5.nativeElement) {
        html2canvas(this.chartContainer5.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image5/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart6Image(): Promise<string> {
   // console.log(this.test, "6");
    return new Promise((resolve, reject) => {
      if (this.chartContainer6 && this.chartContainer6.nativeElement) {
        html2canvas(this.chartContainer6.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image6/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart7Image(): Promise<string> {
    //console.log(this.test, "7");
    return new Promise((resolve, reject) => {
      if (this.chartContainer7 && this.chartContainer7.nativeElement) {
        html2canvas(this.chartContainer7.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image7/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }

  private getChart8Image(): Promise<string> {
    //console.log(this.test, "8");
    return new Promise((resolve, reject) => {
      if (this.chartContainer8 && this.chartContainer8.nativeElement) {
        html2canvas(this.chartContainer8.nativeElement).then(canvas => {
          const imgData = canvas.toDataURL('image8/png');
          resolve(imgData);
        }).catch(error => {
          console.error('Error capturing chart image:', error);
          reject(error);
        });
      } else {
        console.error('Chart element not found or not initialized.');
        reject('Chart element not found or not initialized.');
      }
    });
  }
  private waitForChartRender(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 100); 
    });
  }

  addLine(pdf: jsPDF,leftMargin: number, rightMargin: number, lineY:number ){
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);
  }

  generateZoneName(){
    if(this.selectedZone == 0){
        this.zoneName="CAMPUS HEART FORUM";
    }else if(this.selectedZone == 1){
        this.zoneName="MAIN ENTRANCE";
    }else if(this.selectedZone == 2){
        this.zoneName="DROP OFF";
    }else if(this.selectedZone == 3){
        this.zoneName="OVERALL CAMPUS";
    }else if(this.selectedZone == 4){
        this.zoneName="CAMPUS HEART";
    }else if(this.selectedZone == 5){
        this.zoneName="CAMPUS COURT";
    }
  }

  generateFileName(): string {
    let reportType = '';
    let area = '';
    let timePeriod = '';
    
    // Determine report type
    if (this.selectedReportType == 'op1') {
      reportType = 'People_Count';
    } else if (this.selectedReportType == 'op2') {
      reportType = 'Alarm_Trends';
    } else if (this.selectedReportType == 'op3') {
      reportType = 'Smart_Sensors';
    }
    
    // Determine area
    if (this.selectedReportType == 'op3') {
      // Smart Sensors has different zone handling
      if (this.selectedZone == 4) {
        area = 'Campus_Heart';
      } else if (this.selectedZone == 5) {
        area = 'Campus_Court';
      } else {
        area = 'Smart_Sensors_Zone';
      }
    } else {
      // Regular zones for People Count and Alarm Trends
      if (this.selectedZone == 0) {
        area = 'Campus_Heart_Forum';
      } else if (this.selectedZone == 1) {
        area = 'Main_Entrance';
      } else if (this.selectedZone == 2) {
        area = 'Drop_Off';
      } else if (this.selectedZone == 3) {
        area = 'Overall_Campus';
      } else if (this.selectedZone == 4) {
        area = 'Campus_Heart';
      } else if (this.selectedZone == 5) {
        area = 'Campus_Court';
      }
    }
    
    // Determine time period with specific date/month/year
    if (this.selectedReportType == 'op3') {
      // Smart Sensors uses selectedDate for week selection
      const selectedDateObj = new Date(this.selectedDate);
      const day = String(selectedDateObj.getDate()).padStart(2, '0');
      const month = String(selectedDateObj.getMonth() + 1).padStart(2, '0');
      const year = selectedDateObj.getFullYear();
      timePeriod = `Week_${day}-${month}-${year}`;
    } else if (this.id == '24H') {
      const selectedDateObj = new Date(this.selectedDate);
      const day = String(selectedDateObj.getDate()).padStart(2, '0');
      const month = String(selectedDateObj.getMonth() + 1).padStart(2, '0');
      const year = selectedDateObj.getFullYear();
      timePeriod = `Day_${day}-${month}-${year}`;
    } else if (this.id == '30D') {
      const monthNumber = String(this.getMonthNumber(this.selectedMonth)).padStart(2, '0');
      timePeriod = `Month_${monthNumber}-${this.selectedYear}`;
    } else {
      timePeriod = `Year_${this.selectedYearOnly}`;
    }
    
    return `Crowd_Monitoring_Report_${reportType}_${area}_${timePeriod}`;
  }

  addHeader(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    const img = new Image();
    img.src = './assets/image/report_logo.png'; 
    pdf.addImage(img, 'PNG', 4, 0, 60, 0);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    pdf.text('DASHBOARD FOR CROWD MONITORING', 74, 15);
    pdf.setFontSize(10);
    pdf.setTextColor(153, 0, 0);
    this.generateReportNum();
    pdf.text(`Report NO: ${this.randomNumber}`, 156, 27);

    const lineY = 29;
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);
  }

  generateReportNum(){
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); 
    const year = String(now.getFullYear()).slice(-2);
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    this.randomNumber = `${day}${month}${year}${hours}${minutes}${seconds}`;
  }

  addTimePeriodCrowdData(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
      pdf.setFontSize(13);
      pdf.setTextColor(0, 0, 0);
      pdf.text('CROWD DATA - PEOPLE COUNTING CAMERAS', 10, 37);
      
      pdf.setFont('helvetica', 'normal');
      pdf.text(`${this.zoneName}`, 10, 43);
      const timePeriodY = 53;
      const highlightY = timePeriodY - 4; 
      const highlightHeight = 6;

      pdf.setFont('helvetica', 'bold');
      pdf.setFillColor(234, 235, 240);
      pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text('REPORT GENERATED SETTINGS', leftMargin + 3, timePeriodY);

      pdf.setFont('helvetica', 'normal');
      pdf.text('REPORT TYPE: PEOPLE COUNT', leftMargin + 3, timePeriodY +8);
      pdf.text(`SELECTED AREA: ${this.zoneName}`, leftMargin + 103, timePeriodY +8);

      pdf.setFillColor(234, 235, 240);
      pdf.rect(leftMargin, highlightY + 18, 190, highlightHeight, 'F');
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'bold');
      pdf.text('TIME PERIOD', leftMargin + 3, timePeriodY +18);

      pdf.setFont('helvetica', 'normal');
      if(this.id == '24H'){
        const selectformatDate = formatDate(this.selectedDate, 'dd-MM-yyyy', 'en-US');
        pdf.text(`FROM:  ${selectformatDate} 00:00`, leftMargin + 3, timePeriodY +26);
        pdf.text(`TO:  ${selectformatDate} 23:59`, leftMargin + 103, timePeriodY +26);
      }else if(this.id == '30D'){
        const first = formatDate(this.firstDate, 'dd-MM-yyyy', 'en-US');
        const last = formatDate(this.lastDayOfMonth, 'dd-MM-yyyy', 'en-US');
        pdf.text(`FROM:  ${first}`, leftMargin + 3, timePeriodY +26);
        pdf.text(`TO:  ${last}`, leftMargin + 103, timePeriodY +26);
      }else{
        const firstY = formatDate(this.firstDateyear, 'dd-MM-yyyy', 'en-US');
        const lastY = formatDate(this.lastDateyear, 'dd-MM-yyyy', 'en-US');
        pdf.text(`FROM:  ${firstY}`, leftMargin + 3, timePeriodY +26);
        pdf.text(`TO:  ${lastY}`, leftMargin + 103, timePeriodY +26);
      }
  }

  addTimePeriodAlarmData(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    pdf.setFontSize(13);
    pdf.setTextColor(0, 0, 0);
    pdf.text('ALARM TRENDS - PEOPLE COUNTING CAMERAS', 10, 37);
    
    pdf.setFont('helvetica', 'normal');
    pdf.text(`${this.zoneName}`, 10, 43);
    const timePeriodY = 53;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.text('REPORT GENERATED SETTINGS', leftMargin + 3, timePeriodY);

    pdf.setFont('helvetica', 'normal');
    pdf.text('REPORT TYPE: ALARM TRENDS', leftMargin + 3, timePeriodY +8);
    pdf.text(`SELECTED AREA: ${this.zoneName}`, leftMargin + 103, timePeriodY +8);

    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY + 18, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'bold');
    pdf.text('TIME PERIOD', leftMargin + 3, timePeriodY +18);

    pdf.setFont('helvetica', 'normal');
    if(this.id == '24H'){
      const selectformatDate = formatDate(this.selectedDate, 'dd-MM-yyyy', 'en-US');
      pdf.text(`FROM:  ${selectformatDate} 00:00`, leftMargin + 3, timePeriodY +26);
      pdf.text(`TO:  ${selectformatDate} 23:59`, leftMargin + 103, timePeriodY +26);
    }else if(this.id == '30D'){
      const first = formatDate(this.firstDate, 'dd-MM-yyyy', 'en-US');
      const last = formatDate(this.lastDayOfMonth, 'dd-MM-yyyy', 'en-US');
      pdf.text(`FROM:  ${first}`, leftMargin + 3, timePeriodY +26);
      pdf.text(`TO:  ${last}`, leftMargin + 103, timePeriodY +26);
    }else{
      const firstY = formatDate(this.firstDateyear, 'dd-MM-yyyy', 'en-US');
      const lastY = formatDate(this.lastDateyear, 'dd-MM-yyyy', 'en-US');
      pdf.text(`FROM:  ${firstY}`, leftMargin + 3, timePeriodY +26);
      pdf.text(`TO:  ${lastY}`, leftMargin + 103, timePeriodY +26);
    }
  }

  addTimePeriodSmartData(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    pdf.setFontSize(13);
    pdf.setTextColor(0, 0, 0);
    pdf.text('CROWD DATA - SMART SENSORS', 10, 37);
    
    pdf.setFont('helvetica', 'normal');
    pdf.text(`${this.zoneName}`, 10, 43);
    const timePeriodY = 53;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.text('REPORT GENERATED SETTINGS', leftMargin + 3, timePeriodY);

    pdf.setFont('helvetica', 'normal');
    pdf.text('REPORT TYPE: SMART SENSORS', leftMargin + 3, timePeriodY +8);
    pdf.text(`SELECTED AREA: ${this.zoneName}`, leftMargin + 103, timePeriodY +8);

    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY + 18, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'bold');
    pdf.text('TIME PERIOD', leftMargin + 3, timePeriodY +18);

    pdf.setFont('helvetica', 'normal');
      const selectformatDate = formatDate(this.selectedDate, 'dd-MM-yyyy', 'en-US');
      const selectedDateObj = new Date(this.selectedDate);
      selectedDateObj.setDate(selectedDateObj.getDate() + 6);

      const selectformatlastDate = formatDate(selectedDateObj, 'dd-MM-yyyy', 'en-US');
      pdf.text(`FROM:  ${selectformatDate} `, leftMargin + 3, timePeriodY +26);
      pdf.text(`TO:  ${selectformatlastDate} `, leftMargin + 103, timePeriodY +26); 
  }

  async addPowerChart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {

    const timePeriodY = 88;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    if(this.selectedReportType == 'op1'){
      pdf.text(`PEOPLE COUNT - ${this.zoneName}`, leftMargin + 3, timePeriodY);
    }
    else if(this.selectedReportType == 'op2'){
      pdf.text(`ALARM COUNT - ${this.zoneName}`, leftMargin + 3, timePeriodY);
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`MIN:${this.min}`, leftMargin + 3, timePeriodY +8);
    pdf.text(`MAX:  ${this.max}`, leftMargin + 103, timePeriodY +8);
    const lineY =98;
    pdf.setDrawColor(234, 235, 240);
    pdf.setLineWidth(0.2); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);
    pdf.text(`AVERAGE:  ${this.avg}`, leftMargin + 3, timePeriodY +16);

   const chartImage = await this.getChartImage();
   pdf.addImage(chartImage, 'PNG', leftMargin, 110, 190, 90);
  }

  async addSmartSensor1Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {

    const timePeriodY = 88;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('LIBRARY (BLOCK W1, LEVEL 5)', leftMargin + 3, timePeriodY);
      capacity = this.libraryCapacity;

    }
    else if(this.selectedZone == 5){
      pdf.text('FOOD COURT 2 (BLOCK E4, LEVEL 1)', leftMargin + 3, timePeriodY);
      capacity = this.foodCourt1Capacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart1Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 108, 190, 90);
  }

  async addSmartSensor2Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    const lineY = 19;
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);

    const timePeriodY = 28;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('FOOD COURT 1 (BLOCK W3, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.foodCourtCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('CORRIDOR TO LEVEL 1 (BLOCK E2 TO E3, LEVEL 1)', leftMargin + 3, timePeriodY);
      capacity = this.corridorLevelOneCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart2Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 40, 190, 90);
  }

  async addSmartSensor3Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    
    const timePeriodY = 145;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('EVENT HALL CORRIDOR (BLOCK W1, LEVEL 3)', leftMargin + 3, timePeriodY);
      capacity = this.eventHallCorridorCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('CORRIDOR TO LEVEL 2 (BLOCK E2, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.corridorLevelTwoCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart3Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 158, 190, 90);
  }

  async addSmartSensor4Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    const lineY = 19;
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);

    const timePeriodY = 28;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('W5 CORRIDOR-1 (BLOCK W5, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.w5CorridorOneCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('MULTIPURPOSE HALL LEVEL 2 (BLOCK E5, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.multipurposeLevelTwoCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart4Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 40, 190, 90);
  }

  async addSmartSensor5Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    
    const timePeriodY = 145;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('W5 CORRIDOR-2 (BLOCK W5, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.w5CorridorTwoCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('AUDITORIUM (BLOCK E3, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.auditoriumCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart5Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 158, 190, 90);
  }

  async addSmartSensor6Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    const lineY = 19;
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);

    const timePeriodY = 28;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('STUDENT ACTIVITIES CENTER (BLOCK W3, LEVEL 2)', leftMargin + 3, timePeriodY);
      capacity = this.studentCenterCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('AUDITORIUM: PRE-FUNCTION AREA (BLOCK E3, LEVEL2)', leftMargin + 3, timePeriodY);
      capacity = this.auditoriumFunctionAreaCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart6Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 40, 190, 90);
  }

  async addSmartSensor7Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    
    const timePeriodY = 145;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('EVENT HALL', leftMargin + 3, timePeriodY);
      capacity = this.eventHallCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('AUDITORIUM: PRE-FUNCTION AREA (BLOCK E3, LEVEL3)', leftMargin + 3, timePeriodY);
      capacity = this.auditoriumFunctionAreaLevelCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart7Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 158, 190, 90);
  }

  async addSmartSensor8Chart(pdf: jsPDF,leftMargin: number, rightMargin: number ) {
    const lineY = 19;
    pdf.setDrawColor(63, 81, 181);
    pdf.setLineWidth(0.5); 
    pdf.line(leftMargin, lineY, rightMargin + 190, lineY);

    const timePeriodY = 28;
    const highlightY = timePeriodY - 4; 
    const highlightHeight = 6;

    pdf.setFont('helvetica', 'bold');
    pdf.setFillColor(234, 235, 240);
    pdf.rect(leftMargin, highlightY, 190, highlightHeight, 'F');
    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    let capacity = 0;
    if(this.selectedZone == 4){
      pdf.text('VISITOR & STUDENT SERVICE CENTER (BLOCK W1, LEVEL1)', leftMargin + 3, timePeriodY);
      capacity = this.vistorsCapacity;
    }
    else if(this.selectedZone == 5){
      pdf.text('MULTIPURPOSE HALL LEVEL 4 (BLOCK E5, LEVEL 4)', leftMargin + 3, timePeriodY);
      capacity = this.multipurposeLevelFiveCapacity;
    }

    pdf.setFont('helvetica', 'normal');
    pdf.text(`HOLDING CAPACITY:${capacity}`, leftMargin + 3, timePeriodY +8);

   const chartImage = await this.getChart8Image();
   pdf.addImage(chartImage, 'PNG', leftMargin, 40, 190, 90);
  }

  secondPageHeader(pdf: jsPDF,leftMargin: number, rightMargin: number){
        // pdf.setFontSize(10);
        // pdf.setTextColor(153, 0, 0);
        // pdf.text(`Report NO: ${this.randomNumber}`, 156, 10);
        let xValues: any[];
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(12);
        pdf.setTextColor(0, 0, 0);
        let tableData = [];
        if(this.selectedReportType == 'op1'){
          if(this.id=='24H'){
            const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
            const selecte = new Date(this.selectedDate);
            const day = String(selecte.getDate()).padStart(2, '0');
            const month = monthNames[selecte.getMonth()];
            const year = selecte.getFullYear();
            const formattedDates = `${day} ${month} ${year}`;
            pdf.text(`NUMERICAL DATA - CROWD MONITORING FOR THE DAY ( ${formattedDates})`, leftMargin, 210);
            xValues = this.peopleCountDateTime.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
          } else if(this.id == '30D'){
            pdf.text(`NUMERICAL DATA - CROWD MONITORING FOR THE MONTH ( ${this.selectedMonth} ${this.selectedYear})`, leftMargin, 210);
            xValues = this.peopleCountDateTime.map((date: any) => formatDate(date, 'dd-MM-yyyy', 'en-US'));
          }else{
            pdf.text(`NUMERICAL DATA - CROWD MONITORING FOR YEAR ( ${this.selectedYearOnly})`, leftMargin, 210);
            xValues = this.peopleCountDateTime.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
          }

          tableData = xValues.map((date: string, index: number) => [
            date,                         
            this.peopleCountValue[index] || ''    
          ]);

        }else if(this.selectedReportType == 'op2'){
          if(this.id=='24H'){
            const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
            const selecte = new Date(this.selectedDate);
            const day = String(selecte.getDate()).padStart(2, '0');
            const month = monthNames[selecte.getMonth()];
            const year = selecte.getFullYear();
            const formattedDates = `${day} ${month} ${year}`;
            pdf.text(`NUMERICAL DATA - ALARM TRENDS FOR THE DAY ( ${formattedDates})`, leftMargin, 210);
            xValues = this.alarmCountDateTime.map((time: any) => formatDate(time, 'HH:mm', 'en-US'));
          } else if(this.id == '30D'){
            pdf.text(`NUMERICAL DATA - ALARM TRENDS FOR THE MONTH ( ${this.selectedMonth} ${this.selectedYear})`, leftMargin, 210);
            xValues = this.alarmCountDateTime.map((date: any) => formatDate(date, 'dd-MM-yyyy', 'en-US'));
          }else{
            pdf.text(`NUMERICAL DATA - ALARM TRENDS FOR YEAR ( ${this.selectedYearOnly})`, leftMargin, 210);
            xValues = this.alarmCountDateTime.map((date: any) => formatDate(date, 'MMMM', 'en-US'));
          }
          
          tableData = xValues.map((date: string, index: number) => [
            date,                         
            this.alarmCountValue[index] || ''    
          ]);
        }

  autoTable(pdf, {
      startY: 218, 
      head: [this.tableHead], 
      body: tableData,
      styles: { fontSize: 10 },
      theme: 'grid',
      headStyles: { fillColor: [234, 235, 240], textColor: [0, 0, 0], halign: 'center' },
      bodyStyles: { textColor: [0, 0, 0], halign: 'center'  },
      margin: { left: leftMargin, right: rightMargin },
      didParseCell: (data) => {
        data.cell.styles.lineWidth = { top: 0.1, right: 0, bottom: 0.1, left: 0};
        data.cell.styles.lineColor = [234, 235, 240];
        if (data.column.index === 0) {
          data.cell.styles.lineWidth = { top: 0.1, right: 0, bottom: 0.1, left: 0.1};
      }
      if (data.column.index === 1) {
        data.cell.styles.lineWidth = { top: 0.1, right: 0.1, bottom: 0.1, left: 0};
    }
    }
  });
  }

 setChartOptions() {
    const capacity1 = 100;
    const quarterCapacity1 = capacity1 * 0.25;
    const halfCapacity1 = capacity1 * 0.5;
    const threeQuarterCapacity1 = capacity1 * 0.75;
    this.chartOptions1 = {
      series: this.libraryValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '0.8rem',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
            color: '#27251F'
          }
        },
        categories: this.xAxisLabels,
      },
      yaxis: { 
        labels: {
          style: {
            fontSize: '0.6rem', 
            fontWeight: '400',
            fontFamily: 'IBM Plex Sans',
          }
        },
        title: {
          style: {
            color: '#27251F'
          }
        }
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity1,
                to: -(threeQuarterCapacity1),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity1,
                to: -(halfCapacity1),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity1,
                to: -(quarterCapacity1),
                color: "#fad278"
              },
              {
                from: -quarterCapacity1,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity1,
                color: "#1f9925"
              },
              {
                from: quarterCapacity1,
                to: halfCapacity1,
                color: "#F8BC33"
              },
              {
                from: halfCapacity1,
                to: threeQuarterCapacity1,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity1,
                to: 10*capacity1,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity2 = 100;
    const quarterCapacity2 = capacity2 * 0.25;
    const halfCapacity2 = capacity2 * 0.5;
    const threeQuarterCapacity2 = capacity2 * 0.75;

    this.chartOptions2 = {
      series: this.foodCourtValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      // stroke: {
      //   colors: ["#e4e6e3"],
      // },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity2,
                to: -(threeQuarterCapacity2),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity2,
                to: -(halfCapacity2),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity2,
                to: -(quarterCapacity2),
                color: "#fad278"
              },
              {
                from: -quarterCapacity2,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity2,
                color: "#1f9925"
              },
              {
                from: quarterCapacity2,
                to: halfCapacity2,
                color: "#F8BC33"
              },
              {
                from: halfCapacity2,
                to: threeQuarterCapacity2,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity2,
                to: 10*capacity2,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity3 = 100;
    const quarterCapacity3 = capacity3 * 0.25;
    const halfCapacity3 = capacity3 * 0.5;
    const threeQuarterCapacity3 = capacity3 * 0.75;

    this.chartOptions3 = {
      series: this.eventHallCorridorValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity3,
                to: -(threeQuarterCapacity3),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity3,
                to: -(halfCapacity3),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity3,
                to: -(quarterCapacity3),
                color: "#fad278"
              },
              {
                from: -quarterCapacity3,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity3,
                color: "#1f9925"
              },
              {
                from: quarterCapacity3,
                to: halfCapacity3,
                color: "#F8BC33"
              },
              {
                from: halfCapacity3,
                to: threeQuarterCapacity3,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity3,
                to: 10*capacity3,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity4 = 100;
    const quarterCapacity4 = capacity4 * 0.25;
    const halfCapacity4 = capacity4 * 0.5;
    const threeQuarterCapacity4 = capacity4 * 0.75;

    this.chartOptions4 = {
      series: this.w5CorridorOneValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity4,
                to: -(threeQuarterCapacity4),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity4,
                to: -(halfCapacity4),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity4,
                to: -(quarterCapacity4),
                color: "#fad278"
              },
              {
                from: -quarterCapacity4,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity4,
                color: "#1f9925"
              },
              {
                from: quarterCapacity4,
                to: halfCapacity4,
                color: "#F8BC33"
              },
              {
                from: halfCapacity4,
                to: threeQuarterCapacity4,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity4,
                to: 10*capacity4,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity5 = 100;
    const quarterCapacity5 = capacity5 * 0.25;
    const halfCapacity5 = capacity5 * 0.5;
    const threeQuarterCapacity5 = capacity5 * 0.75;

    this.chartOptions5 = {
      series: this.w5CorridorTwoValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity5,
                to: -(threeQuarterCapacity5),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity5,
                to: -(halfCapacity5),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity5,
                to: -(quarterCapacity5),
                color: "#fad278"
              },
              {
                from: -quarterCapacity5,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity5,
                color: "#1f9925"
              },
              {
                from: quarterCapacity5,
                to: halfCapacity5,
                color: "#F8BC33"
              },
              {
                from: halfCapacity5,
                to: threeQuarterCapacity5,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity5,
                to: 10*capacity5,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity6 = 100;
    const quarterCapacity6 = capacity6 * 0.25;
    const halfCapacity6 = capacity6 * 0.5;
    const threeQuarterCapacity6 = capacity6 * 0.75;

    this.chartOptions6 = {
      series: this.studentCenterValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity6,
                to: -(threeQuarterCapacity6),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity6,
                to: -(halfCapacity6),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity6,
                to: -(quarterCapacity6),
                color: "#fad278"
              },
              {
                from: -quarterCapacity6,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity6,
                color: "#1f9925"
              },
              {
                from: quarterCapacity6,
                to: halfCapacity6,
                color: "#F8BC33"
              },
              {
                from: halfCapacity6,
                to: threeQuarterCapacity6,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity6,
                to: 10*capacity6,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity7 = 100;
    const quarterCapacity7 = capacity7 * 0.25;
    const halfCapacity7 = capacity7 * 0.5;
    const threeQuarterCapacity7 = capacity7 * 0.75;

    this.chartOptions7 = {
      series: this.eventHallValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity7,
                to: -(threeQuarterCapacity7),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity7,
                to: -(halfCapacity7),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity7,
                to: -(quarterCapacity7),
                color: "#fad278"
              },
              {
                from: -quarterCapacity7,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity7,
                color: "#1f9925"
              },
              {
                from: quarterCapacity7,
                to: halfCapacity7,
                color: "#F8BC33"
              },
              {
                from: halfCapacity7,
                to: threeQuarterCapacity7,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity7,
                to: 10*capacity7,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity8 = 100;
    const quarterCapacity8 = capacity8 * 0.25;
    const halfCapacity8 = capacity8 * 0.5;
    const threeQuarterCapacity8 = capacity8 * 0.75;

    this.chartOptions8 = {
      series: this.vistorsValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity8,
                to: -(threeQuarterCapacity8),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity8,
                to: -(halfCapacity8),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity8,
                to: -(quarterCapacity8),
                color: "#fad278"
              },
              {
                from: -quarterCapacity8,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity8,
                color: "#1f9925"
              },
              {
                from: quarterCapacity8,
                to: halfCapacity8,
                color: "#F8BC33"
              },
              {
                from: halfCapacity8,
                to: threeQuarterCapacity8,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity8,
                to: 10*capacity8,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };
    this.test = true;
    
  }

 setChartOptions2() {

    const capacity1 = 100;
    const quarterCapacity1 = capacity1 * 0.25;
    const halfCapacity1 = capacity1 * 0.5;
    const threeQuarterCapacity1 = capacity1 * 0.75;

    this.chartOptions1 = {
      series: this.foodCourt1Values,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity1,
                to: -(threeQuarterCapacity1),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity1,
                to: -(halfCapacity1),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity1,
                to: -(quarterCapacity1),
                color: "#fad278"
              },
              {
                from: -quarterCapacity1,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity1,
                color: "#1f9925"
              },
              {
                from: quarterCapacity1,
                to: halfCapacity1,
                color: "#F8BC33"
              },
              {
                from: halfCapacity1,
                to: threeQuarterCapacity1,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity1,
                to: 10*capacity1,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity2 = 100;
    const quarterCapacity2 = capacity2 * 0.25;
    const halfCapacity2 = capacity2 * 0.5;
    const threeQuarterCapacity2 = capacity2 * 0.75;

    this.chartOptions2 = {
      series: this.corridorLevelOneValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity2,
                to: -(threeQuarterCapacity2),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity2,
                to: -(halfCapacity2),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity2,
                to: -(quarterCapacity2),
                color: "#fad278"
              },
              {
                from: -quarterCapacity2,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity2,
                color: "#1f9925"
              },
              {
                from: quarterCapacity2,
                to: halfCapacity2,
                color: "#F8BC33"
              },
              {
                from: halfCapacity2,
                to: threeQuarterCapacity2,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity2,
                to: 10*capacity2,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity3 = 100;
    const quarterCapacity3 = capacity3 * 0.25;
    const halfCapacity3 = capacity3 * 0.5;
    const threeQuarterCapacity3 = capacity3 * 0.75;

    this.chartOptions3 = {
      series: this.corridorLevelTwoValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity3,
                to: -(threeQuarterCapacity3),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity3,
                to: -(halfCapacity3),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity3,
                to: -(quarterCapacity3),
                color: "#fad278"
              },
              {
                from: -quarterCapacity3,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity3,
                color: "#1f9925"
              },
              {
                from: quarterCapacity3,
                to: halfCapacity3,
                color: "#F8BC33"
              },
              {
                from: halfCapacity3,
                to: threeQuarterCapacity3,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity3,
                to: 10*capacity3,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity4 = 100;
    const quarterCapacity4 = capacity4 * 0.25;
    const halfCapacity4 = capacity4 * 0.5;
    const threeQuarterCapacity4 = capacity4 * 0.75;

    this.chartOptions4 = {
      series: this.multipurposeLevelTwoValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity4,
                to: -(threeQuarterCapacity4),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity4,
                to: -(halfCapacity4),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity4,
                to: -(quarterCapacity4),
                color: "#fad278"
              },
              {
                from: -quarterCapacity4,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity4,
                color: "#1f9925"
              },
              {
                from: quarterCapacity4,
                to: halfCapacity4,
                color: "#F8BC33"
              },
              {
                from: halfCapacity4,
                to: threeQuarterCapacity4,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity4,
                to: 10*capacity4,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity5 = 100;
    const quarterCapacity5 = capacity5 * 0.25;
    const halfCapacity5 = capacity5 * 0.5;
    const threeQuarterCapacity5 = capacity5 * 0.75;

    this.chartOptions5 = {
      series: this.auditoriumValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity5,
                to: -(threeQuarterCapacity5),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity5,
                to: -(halfCapacity5),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity5,
                to: -(quarterCapacity5),
                color: "#fad278"
              },
              {
                from: -quarterCapacity5,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity5,
                color: "#1f9925"
              },
              {
                from: quarterCapacity5,
                to: halfCapacity5,
                color: "#F8BC33"
              },
              {
                from: halfCapacity5,
                to: threeQuarterCapacity5,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity5,
                to: 10*capacity5,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity6 = 100;
    const quarterCapacity6 = capacity6 * 0.25;
    const halfCapacity6 = capacity6 * 0.5;
    const threeQuarterCapacity6 = capacity6 * 0.75;

    this.chartOptions6 = {
      series: this.auditoriumFunctionAreaValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity6,
                to: -(threeQuarterCapacity6),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity6,
                to: -(halfCapacity6),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity6,
                to: -(quarterCapacity6),
                color: "#fad278"
              },
              {
                from: -quarterCapacity6,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity6,
                color: "#1f9925"
              },
              {
                from: quarterCapacity6,
                to: halfCapacity6,
                color: "#F8BC33"
              },
              {
                from: halfCapacity6,
                to: threeQuarterCapacity6,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity6,
                to: 10*capacity6,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity7 = 100;
    const quarterCapacity7 = capacity7 * 0.25;
    const halfCapacity7 = capacity7 * 0.5;
    const threeQuarterCapacity7 = capacity7 * 0.75;

    this.chartOptions7 = {
      series: this.auditoriumFunctionAreaLevelValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity7,
                to: -(threeQuarterCapacity7),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity7,
                to: -(halfCapacity7),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity7,
                to: -(quarterCapacity7),
                color: "#fad278"
              },
              {
                from: -quarterCapacity7,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity7,
                color: "#1f9925"
              },
              {
                from: quarterCapacity7,
                to: halfCapacity7,
                color: "#F8BC33"
              },
              {
                from: halfCapacity7,
                to: threeQuarterCapacity7,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity7,
                to: 10*capacity7,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };

    const capacity8 = 100;
    const quarterCapacity8 = capacity8 * 0.25;
    const halfCapacity8 = capacity8 * 0.5;
    const threeQuarterCapacity8 = capacity8 * 0.75;

    this.chartOptions8 = {
      series: this.multipurposeLevelFiveValues,
      chart: {
        height: this.getChartHeightSmart(),
        width: '50%',
        type: "heatmap"
      },
      xaxis: {
        title : {
          style: {
            fontSize:  '1px',
            fontWeight:  '400',
            fontFamily:  'IBM Plex Sans',
          }
        },
        categories: this.xAxisLabels,
      },
      tooltip: {
        marker: {
          show: false,
        },
        enabled: false,
        enabledOnSeries: undefined,
        shared: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        heatmap: {
          distributed: false,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -100001,
                to: -99999,
                color: "#EAEBF0"
              },
              {
                from: -10*capacity8,
                to: -(threeQuarterCapacity8),
                color: "#fa7c69"
              },
              {
                from: -threeQuarterCapacity8,
                to: -(halfCapacity8),
                color: "#fa9f5c"
              },
              {
                from: -halfCapacity8,
                to: -(quarterCapacity8),
                color: "#fad278"
              },
              {
                from: -quarterCapacity8,
                to: -2,
                color: "#97c79a"
              },
              {
                from: -2,
                to: -0.5,
                color: "#000000"
              },
              {
                from: 0,
                to: quarterCapacity8,
                color: "#1f9925"
              },
              {
                from: quarterCapacity8,
                to: halfCapacity8,
                color: "#F8BC33"
              },
              {
                from: halfCapacity8,
                to: threeQuarterCapacity8,
                color: "#FF6D01"
              },
              {
                from: threeQuarterCapacity8,
                to: 10*capacity8,
                color: '#e2351a'
              }
            ]
          }
        }
      },
      dataLabels: {
        enabled: false
      },
    };
  }
}

