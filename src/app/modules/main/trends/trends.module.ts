import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { TrendsRoutingModule } from './trends-routing.module';
import { TrendsComponent } from './trends.component';
import { FormsModule } from '@angular/forms';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import * as PlotlyJS from 'plotly.js-dist-min';
import { PlotlyModule } from 'angular-plotly.js';
import { NgApexchartsModule } from "ng-apexcharts";
import { NzSpinModule } from 'ng-zorro-antd/spin';

PlotlyModule.plotlyjs = PlotlyJS;

@NgModule({
  declarations: [
    TrendsComponent
  ],
  imports: [
    CommonModule,
    TrendsRoutingModule,
    FormsModule,
    PlotlyModule,
    NzCardModule,
    NzSelectModule,
    NzPopoverModule,
    NzDatePickerModule,
    NzEmptyModule,
    NgApexchartsModule,
    NzSpinModule
  ]
})
export class TrendsModule { }
