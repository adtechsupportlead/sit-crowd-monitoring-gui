import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu.component';
import { MenuGroupComponent } from './menu-group/menu-group.component';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@NgModule({
  declarations: [MenuComponent, MenuItemComponent, MenuGroupComponent],
  imports: [
    CommonModule,
    RouterModule,
    NzMenuModule,
  ],
  exports: [MenuComponent, MenuItemComponent]
})
export class MenuModule { }