import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { filter, map } from 'rxjs/operators';

import { AppService } from 'src/app/app.service';
import { HeaderService } from 'src/app/lib/Theme/components/header/header.service';
import { MENU_ITEMS } from './main-menu';

@Component({
  selector: 'app-main',
  styleUrls: ['./main.component.scss'],
  templateUrl: './main.component.html',
})
export class MainComponent implements OnInit {
  @ViewChild('table') table: ElementRef;

  constructor(
    private app: AppService,
    private headerService: HeaderService
  ) { }

  ngOnInit(): void {
   
  }

  get menu() {
    const role = localStorage.getItem('Role');
    if (['Administrator', 'Developer'].includes(role)) {
      return MENU_ITEMS;
    } else {
      return MENU_ITEMS;
      //return MENU_ITEMS.filter(item => item.title !== 'Report');
    }
  }

  get isCollapsed() {
    return this.headerService.isCollapsed;
  }
}
