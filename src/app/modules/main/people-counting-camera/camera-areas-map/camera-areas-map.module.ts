import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';

import { CameraAreasMapRoutingModule } from './camera-areas-map.routing.module';
import { CameraAreasMapComponent } from './camera-areas-map.component';
import { SitWestZoneForumModule } from '../sit-west-zone-forum/sit-west-zone-forum.module'
import { MainEntranceModule } from '../main-entrance/main-entrance.module';
import { DropOffModule } from '../drop-off/drop-off.module';

@NgModule({
  declarations: [
    CameraAreasMapComponent
  ],
  imports: [
    CommonModule,
    CameraAreasMapRoutingModule,
    SitWestZoneForumModule,
    MainEntranceModule,
    DropOffModule,
    NzButtonModule
  ]
})
export class CameraAreasMapModule { }
