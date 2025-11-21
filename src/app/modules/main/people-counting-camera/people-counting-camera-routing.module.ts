import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PeopleCountingCameraComponent } from './people-counting-camera.component'

const routes: Routes = [{
  path: '',
  component: PeopleCountingCameraComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PeopleCountingCameraRoutingModule { }
