import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { PlotTwoRoutingModule } from './plot-two-routing.module';
import { PlotTwoComponent } from './plot-two.component';
import { NgApexchartsModule } from "ng-apexcharts";


@NgModule({
  declarations: [
    PlotTwoComponent
  ],
  imports: [
    CommonModule,
    PlotTwoRoutingModule,
    NzSpinModule,
    NgApexchartsModule
  ]
})
export class PlotTwoModule { }
