import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PlotOneComponent } from './plot-one.component'

const routes: Routes = [{
  path: '',
  component: PlotOneComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlotOneRoutingModule { }
