import { Component, HostListener, OnInit, ChangeDetectorRef, Renderer2, DoCheck, ElementRef, ViewChild, AfterViewInit, Input } from '@angular/core';
import { UserService } from 'src/app/modules/main/people-counting-camera/camera-areas-map/camera-areas-map.service';
import Hls from 'hls.js';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-camera-map',
  templateUrl: './camera-map.component.html',
  styleUrls: ['./camera-map.component.scss']
})
export class CameraMapComponent implements OnInit, DoCheck, AfterViewInit  {
  @Input() imageSrc: string;
  @Input() cameraCoordinates: { percentageX: number, percentageY: number, cameraId: string }[];

  imageWidth: number = 0;
  showMiniWindow: boolean = false;
  miniWindowX: number = 0;
  miniWindowY: number = 0;
  camNumber: string;
  dragging: boolean = false;
  offsetX: number = 0;
  offsetY: number = 0;
  disablebutton: boolean = false;
  miniWindowWidth: number;
  miniWindowHeight: number;
  isLoading: boolean = true;
  userId: string;
  isCameraAvailable: boolean = true;
  notification: string;

  private hls!: Hls;
  public videoUrl: string;
  public streamUrl: string;
  private isStreamActive: boolean = false;

  @ViewChild('workplaceImage', { static: true }) workplaceImage: ElementRef;

  constructor(
    private cdRef: ChangeDetectorRef,
    private renderer: Renderer2,
    private http: HttpClient,
    private userService: UserService
  ) {
    this.videoUrl = '';
  }

  ngOnInit(): void {
    this.onImageLoad();
    this.userId = this.userService.getUserId();
  }

  ngDoCheck(): void {
    const img = this.workplaceImage.nativeElement as HTMLImageElement;
    if (img.width !== this.imageWidth) {
      this.onImageLoad();
    }
  }

  ngAfterViewInit(): void {
    const img = this.workplaceImage.nativeElement as HTMLImageElement;
    this.renderer.listen(img, 'load', () => this.onImageLoad());
    this.renderer.listen(img, 'error', () => this.onImageLoad());
  }

  onMiniWindowMouseDown(event: MouseEvent): void {
    this.dragging = true;
    this.offsetX = event.clientX - this.miniWindowX;
    this.offsetY = event.clientY - this.miniWindowY;

    // Add event listeners for dragging
    this.renderer.listen('document', 'mousemove', (e: MouseEvent) => this.onMouseMove(e));
    this.renderer.listen('document', 'mouseup', () => this.onMouseUp());
  }

  onMouseMove(event: MouseEvent): void {
    if (this.dragging) {
      this.miniWindowX = event.clientX - this.offsetX;
      this.miniWindowY = event.clientY - this.offsetY;
    }
  }

  onMouseUp(): void {
    this.dragging = false;
  }

  onImageLoad(): void {
    const img = this.workplaceImage.nativeElement as HTMLImageElement;
    this.imageWidth = img.width;
    this.cdRef.detectChanges();
  }

  calculateRectCoordinates(percentageX: number, percentageY: number): string {
    const img = this.workplaceImage.nativeElement as HTMLImageElement;
    const displayedWidth = img.clientWidth;
    const displayedHeight = img.clientHeight;
    
    // Calculate rectangle size based on displayed dimensions
    const rectWidth = displayedWidth * 0.0357;
    const rectHeight = rectWidth;
    
    // Calculate positions based on percentage of displayed dimensions
    const x1 = (displayedWidth - rectWidth) * percentageX / 100;
    const y1 = (displayedHeight - rectHeight) * percentageY / 100;
    const x2 = x1 + rectWidth;
    const y2 = y1 + rectHeight;
    
    return `${x1},${y1},${x2},${y2}`;
  }

  async yourFunction(cameraNumber: string): Promise<void> {
    if (!this.isStreamActive) {
      console.log(this.userId);
      this.isStreamActive = true; // Set the flag to true when starting the stream

      try {
        this.isLoading = true;
        this.cdRef.detectChanges();

        const response = await fetch(`${environment.apiBase}/api/camera/stream?cameraId=${cameraNumber}`);
        if (!response.ok) {
          if (response.status === 429) {
            this.notification = 'Maximum number of concurrent streams reached. Please try again later.';
          } else {
            this.notification = 'Not Available';
          }
          this.isCameraAvailable = false;
          this.camNumber = cameraNumber;
          this.openMiniWindow(cameraNumber);
          this.notification = 'Not Available'
          throw new Error(`Failed to fetch stream URL: ${response.statusText}`);
        }
        const data = await response.json();
        this.streamUrl = data.streamUrl;

        if (!this.disablebutton) {
          this.camNumber = cameraNumber;
          this.isCameraAvailable = true;
          this.openMiniWindow(cameraNumber);
        }

        this.videoUrl = `${environment.apiBase}/api/camera/hls/${cameraNumber}.m3u8`;

        let isM3u8Available = false;
        const maxAttempts = 30;
        const delayBetweenAttempts = 1000;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
          if (!this.isStreamActive) break; // Stop fetching if the stream is no longer active

          try {
            const m3u8Response = await fetch(this.videoUrl);
            if (m3u8Response.ok) {
              isM3u8Available = true;
              break;
            }
          } catch (error) {
            console.warn(`Attempt ${attempt}: .m3u8 file not available yet, retrying...`);
          }

          await new Promise(resolve => setTimeout(resolve, delayBetweenAttempts));
        }

        if (!isM3u8Available) {
          this.isCameraAvailable = false;
          this.camNumber = cameraNumber;
          this.openMiniWindow(cameraNumber);
          throw new Error('.m3u8 file not generated after maximum attempts');
        }

        const videoElement = document.getElementById('video') as HTMLVideoElement;

        if (Hls.isSupported()) {
          this.hls = new Hls();
          this.hls.loadSource(this.videoUrl);
          this.hls.attachMedia(videoElement);
          this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
            console.log('Manifest loaded');
            videoElement.play();
            this.isLoading = false;
            this.cdRef.detectChanges();
          });
          this.hls.on(Hls.Events.ERROR, (event, data) => {
            console.error('HLS error:', data);
            if (data.fatal) {
              switch (data.type) {
                case Hls.ErrorTypes.NETWORK_ERROR:
                  console.error('Fatal network error encountered, try to recover');
                  this.hls.startLoad();
                  break;
                case Hls.ErrorTypes.MEDIA_ERROR:
                  console.error('Fatal media error encountered, try to recover');
                  this.hls.recoverMediaError();
                  break;
                default:
                  console.error('Unrecoverable error encountered, destroying HLS instance');
                  this.hls.destroy();
                  break;
              }
            }
            this.isLoading = false;
            this.cdRef.detectChanges();
          });
        } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
          videoElement.src = this.videoUrl;
          videoElement.addEventListener('loadedmetadata', () => {
            videoElement.play();
            this.isLoading = false;
            this.cdRef.detectChanges();
          });
        }
      } catch (error) {
        console.error('Error loading video stream:', error);
        this.isLoading = false;
        this.cdRef.detectChanges();
      } finally {
        this.isStreamActive = false; // Reset the flag when the stream is stopped or an error occurs
      }
    }
  }

  openMiniWindow(cameraNumber: string): void {
    if(this.isCameraAvailable){
      this.showMiniWindow = true;
    } else{
      this.showMiniWindow = false;
    }

    setTimeout(() => {
      const miniWindowElement = document.querySelector('.mini-window') as HTMLElement;
      this.miniWindowWidth = miniWindowElement.offsetWidth;
      this.miniWindowHeight = miniWindowElement.offsetHeight;

      this.miniWindowX = (window.innerWidth - this.miniWindowWidth) / 2;
      this.miniWindowY = (window.innerHeight - this.miniWindowHeight) / 2;
    });

    this.disablebutton = true;
  }

  ngOnDestroy(): void {
    if (this.hls) {
      this.hls.destroy();
      //this.hls = null;
    }
    this.closeMiniWindow();
  }

  closeMiniWindow(): void {
    if (this.hls) {
      this.hls.destroy();
      //this.hls = null;
    }
    if (this.camNumber) {
      this.http.post(`${environment.apiBase}/api/camera/stop-stream?cameraId=${this.camNumber}`, { cameraId: this.camNumber })
        .subscribe(
          () => {
            console.log('Stream stopped successfully.');
          },
          (error) => {
            console.error('Failed to stop stream:', error);
          }
        );
    }

    if (this.camNumber && this.userId) {
      this.http.delete(`${environment.apiBase}/api/camera/CameraSession/${this.userId}/${this.camNumber}`, {body: { userId: this.userId, cameraId: this.camNumber }})
        .subscribe(
          () => {
            console.log('Stream stopped successfully.');
          },
          (error) => {
            console.error('Failed to stop stream:', error);
          }
        );
    }

    this.isStreamActive = false;
    this.isLoading = true;
    this.showMiniWindow = false;
    this.disablebutton = false;
    this.cdRef.detectChanges();
  }
  closeLabel() {
    this.isCameraAvailable = true;
  }
}