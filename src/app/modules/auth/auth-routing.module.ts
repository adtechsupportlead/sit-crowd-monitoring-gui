import { RouterModule, Routes } from '@angular/router';

import { AuthComponent } from './auth.component';
import { NgModule } from '@angular/core';

const routes: Routes = [{
  path: '',
  component: AuthComponent,
  children: [
    {
      path: 'login',
      loadChildren: () => import('./login/login.module').then(m => m.LoginModule)
    },
    {
      path: 'reset-password',
      loadChildren: () => import('./reset-password/reset-password.module').then(m => m.ResetPasswordModule)
    },
    {
      path: 'forgot-password',
      loadChildren: () => import('./forgot-password/forgot-password.module').then(m => m.ForgotPasswordModule)
    },
    {
      path: '',
      redirectTo: 'login',
      pathMatch: 'full',
    },
    { path: '**', redirectTo: 'login' },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
