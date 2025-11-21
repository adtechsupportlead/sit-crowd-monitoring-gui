import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CameraAreasMapComponent } from './camera-areas-map.component'

const routes: Routes = [{
  path: '',
  component: CameraAreasMapComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CameraAreasMapRoutingModule { }
