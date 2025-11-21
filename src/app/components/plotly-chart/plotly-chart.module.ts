import * as PlotlyJS from 'plotly.js-dist-min';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlotlyChartComponent } from './plotly-chart.component';
import { PlotlyModule } from 'angular-plotly.js';

PlotlyModule.plotlyjs = PlotlyJS;
@NgModule({
  declarations: [PlotlyChartComponent],
  imports: [
    CommonModule,
    PlotlyModule,
  ],
  exports: [
    PlotlyChartComponent
  ]
})
export class PlotlyChartModule { }
