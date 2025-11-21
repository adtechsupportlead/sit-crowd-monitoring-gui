import { Component, Input, OnDestroy, OnInit, EventEmitter, Output } from '@angular/core';
import { NavigationCancel, NavigationEnd, Router } from '@angular/router';

import { Subscription } from 'rxjs';
import { HeaderService } from './../header/header.service';

@Component({
  selector: 'ngx-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit, OnDestroy {
  // @Input() items: NbMenuItem[];
  @Input() items: any[];
  @Input() compact: boolean = false;
  link: string;

  private themeMobileQuerySub: Subscription;
  private sidebarSub: Subscription;

  constructor(
    private router: Router,
    private headerService: HeaderService,
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd || event instanceof NavigationCancel) {
        this.link = event['urlAfterRedirects'] || event['url'];
      }
    });
  }

  ngOnInit(): void { }

  ngOnDestroy(): void {
    this.themeMobileQuerySub.unsubscribe();
    this.sidebarSub.unsubscribe();
  }

  toggleCompact() {
    this.compact = !this.compact;
    this.headerService.isCollapsed.next(this.compact);
  }

}
