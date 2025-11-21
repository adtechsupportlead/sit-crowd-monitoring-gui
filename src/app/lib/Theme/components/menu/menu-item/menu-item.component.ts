import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';

import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'ngx-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss']
})

export class MenuItemComponent implements OnInit {
  @Input() icon: string;
  @Input() title: string;
  @Input() link: string;
  @Input() compact: boolean = false;
  @Input() activeUrl: string;

  constructor() { }

  ngOnInit(): void { 
  }

  get active() {
    return this.activeUrl == this.link || this.activeUrl?.includes(this.link);
  }
}
