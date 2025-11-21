import { APP_INITIALIZER, NgModule } from '@angular/core';
import { DEFAULT_TIMEOUT, TimeoutInterceptor } from './interceptors/timeout.interceptor';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AppService } from './app.service';
import { AuthGuard } from './modules/auth/auth.guard';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { AuthService } from './modules/auth/auth.service';
import { BrowserModule } from '@angular/platform-browser';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { IconsProviderModule } from './icons-provider.module';
import { IMPORTS } from './templates/basic-component.template';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NgApexchartsModule } from "ng-apexcharts";
registerLocaleData(en);

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }),
    BrowserAnimationsModule,
    IconsProviderModule,
    NzSpinModule,
    NgApexchartsModule,
    ...IMPORTS,
  ],
  providers: [
    [{
    provide: APP_INITIALIZER,
    multi: true,
    deps: [AppService],
    useFactory: (service: AppService) => {
      return () => {
        return service.init()
      }
    }
  }],
  [{ provide: HTTP_INTERCEPTORS, useClass: TimeoutInterceptor, multi: true }],
  [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  [{ provide: DEFAULT_TIMEOUT, useValue: 30000 }],
  AuthGuard,
  AuthService,
  { provide: NZ_I18N, useValue: en_US },],
  bootstrap: [AppComponent]
})
export class AppModule { }
