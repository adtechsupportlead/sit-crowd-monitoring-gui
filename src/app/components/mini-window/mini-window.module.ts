import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MiniWindowComponent } from './mini-window.component';
import { VideoPlayerComponent } from '../video-player/video-player.component';

@NgModule({
  declarations: [MiniWindowComponent],
  imports: [CommonModule, VideoPlayerComponent],
  exports: [MiniWindowComponent] // Export the component
})
export class MiniWindowModule { }