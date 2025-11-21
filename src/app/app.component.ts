import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  private beforeUnloadListener: () => void;
  isCollapsed = false;
  
  constructor(private readonly appService: AppService) {}

  
  ngOnInit(): void {
    if (!localStorage.getItem('loginString')) {
      const loginString = window.location.href.split('?')[1];
      if (loginString) {
        localStorage.setItem('loginString', loginString);
      }
    }
    this.beforeUnloadListener = () => {
      localStorage.clear();
    };
    window.addEventListener('beforeunload', this.beforeUnloadListener);
  }

  ngOnDestroy() {
    window.removeEventListener('beforeunload', this.beforeUnloadListener);
  }
  
  get loading() {
    return this.appService.loading;
  }
}
