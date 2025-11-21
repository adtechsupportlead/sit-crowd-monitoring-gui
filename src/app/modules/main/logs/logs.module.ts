import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LogsRoutingModule } from './logs-routing.module';
import { LogsComponent } from './logs.component';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NgApexchartsModule } from "ng-apexcharts";
import { NzSelectModule } from 'ng-zorro-antd/select';
import { ReactiveFormsModule } from '@angular/forms';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
@NgModule({
  declarations: [
    LogsComponent
  ],
  imports: [
    CommonModule,
    LogsRoutingModule,
    NzSegmentedModule,
    NzSwitchModule,
    FormsModule,
    NzGridModule,
    NzIconModule,
    NgApexchartsModule,
    NzPopoverModule,
    NzDatePickerModule,
    NzSelectModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzInputModule,
    NzModalModule,
    NzRadioModule
  ]
})
export class LogsModule { }
