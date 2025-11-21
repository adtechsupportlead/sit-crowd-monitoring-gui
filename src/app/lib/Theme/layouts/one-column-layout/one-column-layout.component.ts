import { Component, OnInit } from '@angular/core';
import { HeaderService } from 'src/app/lib/Theme/components/header/header.service';

@Component({
  selector: 'ngx-one-column-layout',
  templateUrl: './one-column-layout.component.html',
  styleUrls: ['./one-column-layout.component.scss']
})
export class OneColumnLayoutComponent implements OnInit {
  isCollapsed = false;
  
  
  constructor(
    private headerService: HeaderService,
  ) { 
    this.headerService.isCollapsed.subscribe((value)=> {
      this.isCollapsed = value;
    })
  }

  ngOnInit(): void { }

}
