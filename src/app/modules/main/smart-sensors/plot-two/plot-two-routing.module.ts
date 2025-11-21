import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PlotTwoComponent } from './plot-two.component'

const routes: Routes = [{
  path: '',
  component: PlotTwoComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlotTwoRoutingModule { }
