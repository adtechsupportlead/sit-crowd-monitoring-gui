import { CommonModule } from '@angular/common';
import { MainComponent } from './main.component';
import { MainRoutingModule } from './main-routing.module';
import { NgModule } from '@angular/core';
import { ThemeModule } from 'src/app/lib/Theme/theme.module';

@NgModule({
  declarations: [MainComponent],
  imports: [
    CommonModule,
    MainRoutingModule,
    ThemeModule
  ]
})
export class MainModule { }
