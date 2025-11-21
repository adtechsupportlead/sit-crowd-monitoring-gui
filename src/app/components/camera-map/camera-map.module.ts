import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CameraMapComponent } from './camera-map.component';
import { MiniWindowModule } from '../mini-window/mini-window.module';

@NgModule({
  declarations: [CameraMapComponent],
  imports: [CommonModule, MiniWindowModule],
  exports: [CameraMapComponent] // Export the component
})
export class CameraMapModule { }