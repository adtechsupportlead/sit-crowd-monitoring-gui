import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList} from '@angular/core';
import { formatDate } from '@angular/common';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { PlotOneService } from './plot-one.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from 'src/app/app.service';
import { takeUntil } from 'rxjs/operators';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexTitleSubtitle,
  ApexDataLabels,
  ApexChart,
  ApexPlotOptions,
  ApexLegend,
  ApexXAxis,
  ApexYAxis,
  ApexGrid,
  ApexStroke,
  ApexTooltip,
  ApexResponsive,
  ApexAnnotations
} from "ng-apexcharts";

export type ChartOptions = {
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
  selector: 'app-plot-one',
  templateUrl: './plot-one.component.html',
  styleUrls: ['./plot-one.component.scss']
})
export class PlotOneComponent extends BasicComponent implements OnInit {
  @ViewChildren('chartRef') chartElements!: QueryList<ElementRef>;
  @ViewChild("chart") chart: ChartComponent;
  public chartOptions1: Partial<ChartOptions>;
  public chartOptions2: Partial<ChartOptions>;
  public chartOptions3: Partial<ChartOptions>;
  public chartOptions4: Partial<ChartOptions>;
  public chartOptions5: Partial<ChartOptions>;
  public chartOptions6: Partial<ChartOptions>;
  public chartOptions7: Partial<ChartOptions>;
  public chartOptions8: Partial<ChartOptions>; 

  loader = true;
  libraryChart:any;
  libraryValues = []; 
  foodCourtChart:any;
  foodCourtValues = [];
  eventHallChart:any;
  eventHallValues = [];
  w5CorridorOneChart:any;
  w5CorridorOneValues = [];
  w5CorridorTwoChart:any;
  w5CorridorTwoValues = [];
  studentCenterChart:any;
  studentCenterValues = [];
  w3CorridorOneChart:any;
  w3CorridorTwoChart:any;
  libraryCapacity:any;
  foodCourtCapacity:any;
  eventHallCapacity:any;
  w5CorridorOneCapacity:any;
  w5CorridorTwoCapacity:any;
  studentCenterCapacity:any;

  public now: Date = new Date();  
  nowHour = this.now.setMinutes(0);

  xAxisLabels =['00:00','','02:00','','04:00','','06:00','','08:00','','10:00','','12:00','','14:00','','16:00','','18:00','','20:00','','22:00',''];
  eventHallCorridorCapacity: any;
  eventHallCorridorValues = [];
  vistorsCapacity: any;
  vistorsValues = [];
  
  constructor(
    public service: PlotOneService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService
  ) 

  {
    super(toast,dialog,appService);
    this.now = new Date(); 
  }

  ngOnInit(): void {
    this.getWesttZone(); // Initial load
    
    setTimeout(() => {
      window.location.reload();
    }, 600000);
  }
 
  ngAfterViewInit() { 
    setTimeout(() => {
      this.chartElements.forEach(chartElement => {
        chartElement.nativeElement.classList.add('responstive-chart');
      });
    }, 1000);
  }
  getWesttZone() {
    this.service.getWestZone().pipe(takeUntil(this.destroy$)).subscribe(
      res => {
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
      },
      err => {
        this.showError('Unable to retrieve smart sensor data','Smart Sensors');
      }
    )
  }

  downloadChart(num:any, name:string) { 
    const chartContainer = document.querySelector(`.chart${num}`) as HTMLElement;
    if (chartContainer) {
      html2canvas(chartContainer).then(canvas => {
        canvas.toBlob(blob => {
          saveAs(blob, `chart-${name}.jpg`);
        });
      });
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
    let currentDate = new Date();

    let daysToSubtract = currentDate.getDay() - 1;
    if (daysToSubtract < 0) {
      daysToSubtract += 7; 
    }

    let targetDayIndex = this.getDayIndex(longDayName);
    let daysToAdd = targetDayIndex - daysToSubtract;
    currentDate.setDate(currentDate.getDate() + daysToAdd);

    let day = currentDate.getDate();
    let month = currentDate.toLocaleString('default', { month: 'short' });
    let year = currentDate.getFullYear();
    
    let dayName = this.getDayName(currentDate.getDay());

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

getChartHeight(): number {
  return window.innerHeight * 0.225;    
}

  setChartOptions() {
    const capacity1 = 100;
    const quarterCapacity1 = capacity1 * 0.25;
    const halfCapacity1 = capacity1 * 0.5;
    const threeQuarterCapacity1 = capacity1 * 0.75;

    this.chartOptions1 = {
      series: this.libraryValues,
      chart: {
        height: 200,
        width: '300px',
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
      series: this.foodCourtValues,
      chart: {
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
        height: 200,
        width: '300px',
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
