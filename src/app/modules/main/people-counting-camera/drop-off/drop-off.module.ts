import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DropOffRoutingModule } from './drop-off-routing.module';
import { DropOffComponent } from './drop-off.component';
import { CameraMapModule } from 'src/app/components/camera-map/camera-map.module'; // Import CameraMapModule

@NgModule({
  declarations: [
    DropOffComponent
  ],
  imports: [
    CommonModule,
    DropOffRoutingModule,
    CameraMapModule // Import CameraMapModule here
  ],
  exports: [DropOffComponent]
})
export class DropOffModule { }