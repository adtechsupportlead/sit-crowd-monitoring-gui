import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainEntranceComponent } from './main-entrance.component'

const routes: Routes = [{
  path: '',
  component: MainEntranceComponent,
}];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainEntranceRoutingModule { }
