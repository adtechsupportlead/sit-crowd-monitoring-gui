import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { PlotOneRoutingModule } from './plot-one-routing.module';
import { PlotOneComponent } from './plot-one.component';
import { NgApexchartsModule } from "ng-apexcharts";

@NgModule({
  declarations: [
    PlotOneComponent
  ],
  imports: [
    CommonModule,
    PlotOneRoutingModule,
    NzSpinModule,
    NgApexchartsModule
  ]
})
export class PlotOneModule { }
