import { Component, OnInit } from '@angular/core';
import { UserService } from './camera-areas-map.service';

@Component({
  selector: 'app-camera-areas-map',
  templateUrl: './camera-areas-map.component.html',
  styleUrls: ['./camera-areas-map.component.scss']
})
export class CameraAreasMapComponent implements OnInit {

  tabId: any = 1;
  userId: string;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.userId = this.userService.getUserId();
  }

  navigateToComponent(tab: any) {
    this.tabId = tab;
  }
}