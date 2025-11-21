import { CapitalizePipe, NumberWithCommasPipe, PluralPipe, RoundPipe, TimingPipe } from './pipes';
import { ModuleWithProviders, NgModule } from '@angular/core';

import { BasicLayoutComponent } from './layouts/basic-layout/basic-layout.component';
import { CommonModule } from '@angular/common';
import { HeaderModule } from './components/header/header.module';
import { MenuModule } from './components/menu/menu.module';

import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { LayoutsModule } from './layouts/one-column-layout/layouts.module';

const PIPES = [
  CapitalizePipe,
  PluralPipe,
  RoundPipe,
  TimingPipe,
  NumberWithCommasPipe,
];

@NgModule({
  declarations: [BasicLayoutComponent, ...PIPES],
  imports: [
    CommonModule,
    HeaderModule,
    MenuModule,
    NzLayoutModule,
    NzMenuModule,
    NzMessageModule,
    NzModalModule,
    NzDropDownModule,
    NzAvatarModule,
    LayoutsModule
  ],
  exports: [
    BasicLayoutComponent,
    HeaderModule,
    MenuModule,
    LayoutsModule,
    ...PIPES
  ]
})
export class ThemeModule { 
  static forRoot(): ModuleWithProviders<ThemeModule> {
    return {
      ngModule: ThemeModule,
    };
  }
}
