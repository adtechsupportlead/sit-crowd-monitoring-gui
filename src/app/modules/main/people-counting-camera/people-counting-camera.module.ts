import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PeopleCountingCameraRoutingModule } from './people-counting-camera-routing.module';
import { PeopleCountingCameraComponent } from './people-counting-camera.component';


@NgModule({
  declarations: [
    PeopleCountingCameraComponent
  ],
  imports: [
    CommonModule,
    PeopleCountingCameraRoutingModule
  ]
})
export class PeopleCountingCameraModule { }
