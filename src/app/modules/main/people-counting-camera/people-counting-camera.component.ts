import { Component, OnInit } from '@angular/core';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { PeopleCountingCameraService } from './people-counting-camera.service';
import { NzNotificationModule, NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { takeUntil } from 'rxjs/operators';
import { AppService } from 'src/app/app.service';
import { timer } from 'rxjs';

@Component({
  selector: 'app-people-counting-camera',
  templateUrl: './people-counting-camera.component.html',
  styleUrls: ['./people-counting-camera.component.scss']
})
export class PeopleCountingCameraComponent extends BasicComponent implements OnInit {
  
  public now: Date = new Date(); 
  fifteenMinutesEarlier: Date = new Date(this.now.getTime() - (15 * 60000));
  camera: any;
  imageUrlWest: string;
  imageUrlMain: string;
  imageUrlDrop: string;

  activeButtonWest: string = 'Camera-01';
  activeButtonMain: string = 'E1-L1-COM-C38';
  activeButtonDrop: string = 'E6-L1-COM-C4';

  // Variables to track last update time for each image
  private lastUpdateWest: Date;
  private lastUpdateMain: Date;
  private lastUpdateDrop: Date;

  // Refresh interval in milliseconds (10 minutes)
  private readonly IMAGE_REFRESH_INTERVAL = 10 * 60 * 1000;

  constructor(
    public service: PeopleCountingCameraService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService,
  ) { 
    super(toast,dialog,appService);
    
    // Update current time every second
    setInterval(() => {
      this.now = new Date();
      this.checkAndRefreshImages();
    }, 1000);

    // Set up periodic refresh for all images
    timer(0, this.IMAGE_REFRESH_INTERVAL).subscribe(() => {
      this.refreshAllImages();
    });
  }

  ngOnInit(): void { 
    this.getCamera();
    this.initializeImages();
  }

  initializeImages(): void {
    this.getImage(this.activeButtonWest, 'west');
    this.getImage(this.activeButtonMain, 'main');
    this.getImage(this.activeButtonDrop, 'drop');
  }

  refreshAllImages(): void {
    if (this.activeButtonWest) this.getImage(this.activeButtonWest, 'west');
    if (this.activeButtonMain) this.getImage(this.activeButtonMain, 'main');
    if (this.activeButtonDrop) this.getImage(this.activeButtonDrop, 'drop');
    this.getCamera();
  }

  checkAndRefreshImages(): void {
    const now = new Date();
    
    if (this.lastUpdateWest && (now.getTime() - this.lastUpdateWest.getTime() >= this.IMAGE_REFRESH_INTERVAL)) {
      this.getImage(this.activeButtonWest, 'west');
    }
    
    if (this.lastUpdateMain && (now.getTime() - this.lastUpdateMain.getTime() >= this.IMAGE_REFRESH_INTERVAL)) {
      this.getImage(this.activeButtonMain, 'main');
    }
    
    if (this.lastUpdateDrop && (now.getTime() - this.lastUpdateDrop.getTime() >= this.IMAGE_REFRESH_INTERVAL)) {
      this.getImage(this.activeButtonDrop, 'drop');
    }
  }

  setActiveButtonWest(buttonLabel: string): void {
    this.activeButtonWest = buttonLabel;
    this.getImage(buttonLabel, 'west');
  }

  setActiveButtonMain(buttonLabel: string): void {
    this.activeButtonMain = buttonLabel;
    this.getImage(buttonLabel, 'main');
  }

  setActiveButtonDrop(buttonLabel: string): void {
    this.activeButtonDrop = buttonLabel;
    this.getImage(buttonLabel, 'drop');
  }

  getCamera() {
      this.service.getCamera().subscribe(
        res => {
          this.camera = res;
        },
        err => {
          this.showError('Unable to retrieve people counting camera data','Cameras');
        }
      )
  }

  getImage(camera: string, imageType: 'west' | 'main' | 'drop') {
    this.service.getImage(camera).pipe(
      takeUntil(this.destroy$)
    ).subscribe(
      (base64Data: string) => {
        let imageUrl: string;
        // Ensure the response starts with 'data:image'
        if (base64Data.startsWith('data:image')) {
          imageUrl = base64Data;
        } else {
          // If not properly formatted, add the prefix
          imageUrl = `data:image/jpeg;base64,${base64Data}`;
        }

        // Update the correct image URL based on the imageType
        switch(imageType) {
          case 'west':
            this.imageUrlWest = imageUrl;
            this.lastUpdateWest = new Date();
            break;
          case 'main':
            this.imageUrlMain = imageUrl;
            this.lastUpdateMain = new Date();
            break;
          case 'drop':
            this.imageUrlDrop = imageUrl;
            this.lastUpdateDrop = new Date();
            break;
        }
      },
      err => {
        const errorImageUrl = './../../../../../assets/image/downloadbase64.png';
        // Update the correct image URL based on the imageType
        switch(imageType) {
          case 'west':
            this.imageUrlWest = errorImageUrl;
            break;
          case 'main':
            this.imageUrlMain = errorImageUrl;
            break;
          case 'drop':
            this.imageUrlDrop = errorImageUrl;
            break;
        }
        console.error('Image load error:', err);
      }
    );
  }
}