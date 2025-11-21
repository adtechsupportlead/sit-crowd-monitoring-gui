import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SitWestZoneForumComponent } from './sit-west-zone-forum.component'

const routes: Routes = [{
  path: '',
  component: SitWestZoneForumComponent,
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SitWestZoneForumRoutingModule { }
