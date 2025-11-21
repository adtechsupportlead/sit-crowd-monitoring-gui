import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'auth',
  styleUrls: ['./auth.component.scss'],
  template: `
    <ngx-basic-layout>
      <router-outlet></router-outlet>
    </ngx-basic-layout>
  `,
})
export class AuthComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
