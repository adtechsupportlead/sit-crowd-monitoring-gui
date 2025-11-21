import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-plotly-chart',
  templateUrl: './plotly-chart.component.html',
  styleUrls: ['./plotly-chart.component.scss']
})
export class PlotlyChartComponent implements OnInit {

  public data:any = [];

  public layout:any =  {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    colorway: [],
    shapes: [],
    margin: {
      t: 15,
      b: 30,
      l: 50,
      r: 0,
      pad: 0,
      autoexpand: false
    },
    xaxis:{
      title: {
        text: 'Day',
        //standoff: 20
      },
      titlefont: {
        size: 15,
        color: '#23495A'
      },
      // type: 'date',
      // rangebreaks: {
      //   enabled: true,
      //   pattern: 'hour'
      // },
      tickfont: {
        size: 10,
        color: 'black'
      },
      // tickformatstops: [
      //   {
      //     "dtickrange": [null, 1000],
      //     "value": "%H:%M:%S"
      //   },
      //   {
      //     "dtickrange": [1000, 60000],
      //     "value": "%H:%M:%S"
      //   },
      //   {
      //     "dtickrange": [60000, 3600000],
      //     "value": "%H:%M"
      //   },
      //   {
      //     "dtickrange": [3600000, 86400000],
      //     "value": "%H:%M"
      //   },
      //   {
      //     "dtickrange": [86400000, 604800000],
      //     "value": "%e. %b"
      //   },
      //   {
      //     "dtickrange": [604800000, "M1"],
      //     "value": "%e. %b"
      //   },
      //   {
      //     "dtickrange": ["M1", "M12"],
      //     "value": "%b '%y"
      //   },
      //   {
      //     "dtickrange": ["M12", null],
      //     "value": "%Y"
      //   }
      // ]
    },
    yaxis: {
      title: {
        text: 'Electrical Energy Consumption(kWh)',
      },
      titlefont: {
        size: 15,
        color: '#23495A'
      },

      seperators: ",.",
      tickfont: {
        size: 10,
        color: 'black'
      },
    },
    legend: {
      x: 0,
      y: 1.2,
      orientation: 'h',
      font: {
        color: '#000'
      }
    }
  };

  public plotConfig:any =  {
    scrollZoom: false,
    displayModeBar: false,
    responsive: true,
  };

  constructor() { }

  ngOnInit(): void {
  }
}

