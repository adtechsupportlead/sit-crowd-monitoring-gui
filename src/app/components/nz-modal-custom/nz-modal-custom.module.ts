import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzModalCustomComponent } from './nz-modal-custom.component';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';



@NgModule({
  declarations: [NzModalCustomComponent],
  imports: [
    CommonModule,
    NzModalModule,
    NzButtonModule,
  ],
  exports: [
    NzModalCustomComponent
  ]
})
export class NzModalCustomModule { }
