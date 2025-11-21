import { RouterModule, Routes } from '@angular/router';

import { MainComponent } from './main.component';
import { NgModule } from '@angular/core';
import { AuthGuard } from '../auth/auth.guard';

const routes: Routes = [{
  path: '',
  component: MainComponent,
  children: [
    {
      path: 'people_counting_camera',
      data: {animation: 'people_counting_camera'},
      loadChildren: () => import('src/app/modules/main/people-counting-camera/people-counting-camera.module').then(m => m.PeopleCountingCameraModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'people_counting_camera/camera-areas-map',
      data: { animation: 'camera-areas-map' },
      loadChildren: () => import('./people-counting-camera/camera-areas-map/camera-areas-map.module').then(m => m.CameraAreasMapModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'smart_sensors/plot_one',
      data: { animation: 'plot-one'},
      loadChildren: () => import('./smart-sensors/plot-one/plot-one.module').then(m => m.PlotOneModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'smart_sensors/plot_two',
      data: { animation: 'plot-two'},
      loadChildren: () => import('./smart-sensors/plot-two/plot-two.module').then(m => m.PlotTwoModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'alarms',
      data: {animation: 'alerts'},
      loadChildren: () => import('src/app/modules/main/alerts/alerts.module').then(m => m.AlertsModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'trends',
      data: {animation: 'trends'},
      loadChildren: () => import('src/app/modules/main/trends/trends.module').then(m => m.TrendsModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'configurations',
      data: {animation: 'configurations'},
      loadChildren: () => import('src/app/modules/main/configurations/configurations.module').then(m => m.ConfigurationsModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'logs',
      data: {animation: 'logs'},
      loadChildren: () => import('src/app/modules/main/logs/logs.module').then(m => m.LogsModule),
      //canActivate: [AuthGuard]
    },
    {
      path: 'reports',
      data: {animation: 'reports'},
      loadChildren: () => import('src/app/modules/main/reports/reports.module').then(m => m.ReportsModule),
      //canActivate: [AuthGuard]
    },
    {
      path: '',
      redirectTo: 'people_counting_camera',
      pathMatch: 'full',
    },
    { path: '**', redirectTo: 'people_counting_camera' },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
