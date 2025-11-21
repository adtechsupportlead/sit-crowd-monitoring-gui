import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainEntranceRoutingModule } from './main-entrance-routing.module';
import { MainEntranceComponent } from './main-entrance.component';
import { CameraMapModule } from 'src/app/components/camera-map/camera-map.module'; // Import CameraMapModule

@NgModule({
  declarations: [
    MainEntranceComponent
  ],
  imports: [
    CommonModule,
    MainEntranceRoutingModule,
    CameraMapModule // Import CameraMapModule here
  ],
  exports: [MainEntranceComponent]
})
export class MainEntranceModule { }