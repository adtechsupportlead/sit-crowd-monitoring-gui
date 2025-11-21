import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SitWestZoneForumRoutingModule } from './sit-west-zone-forum-routing.module';
import { SitWestZoneForumComponent } from './sit-west-zone-forum.component';
import { CameraMapModule } from 'src/app/components/camera-map/camera-map.module';

@NgModule({
  declarations: [
    SitWestZoneForumComponent
  ],
  imports: [
    CommonModule,
    SitWestZoneForumRoutingModule,
    CameraMapModule
  ],
  exports: [SitWestZoneForumComponent]
})
export class SitWestZoneForumModule { }