import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { AppService } from 'src/app/app.service';
import { HeaderService } from './header.service';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'ngx-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Input() isCollapsed!: boolean;
  @Output() isCollapsedChange = new EventEmitter<boolean>();
  //public now: Date = new Date();
  public now$: Observable<Date>;
  // items = [{ title: 'Log out' }];
  alarmCount:any;
  userName: string;
  private alarmCountInterval: any;

  constructor(  
    private app: AppService,
    private actRoute: ActivatedRoute,
    private headerService: HeaderService,
  ) { 
    this.now$ = interval(1000).pipe(
      map(() => new Date())
    );
  }

  ngOnInit(): void {
    this.userName = localStorage.getItem('User')
    this.headerService.isCollapsed.next(this.isCollapsed);
    this.getAlarmCountToday();
    this.alarmCountInterval = setInterval(() => {
      this.getAlarmCountToday();
    }, 900000);

  }

  collapseSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.isCollapsedChange.emit(this.isCollapsed);
    this.headerService.isCollapsed.next(this.isCollapsed);
  }

  get user() {
    return this.app.user;
  }

  get route() {
    return this.actRoute.snapshot.children[0].data?.name;
  }

  getAlarmCountToday(){
    this.headerService.getTodayAlarmCount().subscribe(data=>{
        this.alarmCount = data;
    })
  }

  navigateToAlarmPage(){
    window.location.href = '/alarms';
  }

  navToIconics() {
    localStorage.clear();
    window.location.href = environment.iconicsGui;
  }

}
