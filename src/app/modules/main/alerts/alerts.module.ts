import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AlertsRoutingModule } from './alerts-routing.module';
import { AlertsComponent } from './alerts.component';


@NgModule({
  declarations: [
    AlertsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    AlertsRoutingModule
  ]
})
export class AlertsModule { }
