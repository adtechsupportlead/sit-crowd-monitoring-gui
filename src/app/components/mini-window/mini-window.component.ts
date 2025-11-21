import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-mini-window',
  templateUrl: './mini-window.component.html',
  styleUrls: ['./mini-window.component.scss']
})
export class MiniWindowComponent implements OnInit {
  @Input() miniWindowX: number;
  @Input() miniWindowY: number;
  @Input() camNumber: string;
  @Input() isLoading: boolean;
  @Input() videoUrl: string;
  @Input() userId: string;

  @Output() closeWindow = new EventEmitter<void>();
  @Output() startDragging = new EventEmitter<MouseEvent>();

  dragging: boolean = false;
  offsetX: number = 0;
  offsetY: number = 0;
  watchInterval: any;
  timeStamp: any;

  constructor(
      private http: HttpClient
    ){}

  ngOnInit(): void {
    this.startWatchTracking()
  }


  onMiniWindowMouseDown(event: MouseEvent): void {
    this.startDragging.emit(event);
  }

  closeMiniWindow(): void {
    this.closeWindow.emit();
  }

  private startWatchTracking() {
    this.cameraSession();
    this.watchInterval = setInterval(() => {
      this.updateWatchStatus();
    }, 10000);
  }

  private stopWatchTracking() {
    if (this.watchInterval) {
      clearInterval(this.watchInterval);
    }
    /*if (this.camNumber) {
      this.http.post(`${environment.apiBase}/api/camera/stop-stream?cameraId=${this.camNumber}`, { cameraId: this.camNumber })
        .subscribe(
          () => {
            console.log('Stream stopped successfully.');
          },
          (error) => {
            console.error('Failed to stop stream:', error);
          }
        );
      this.camNumber = null;
    }*/
    if (this.camNumber && this.userId) {
      this.http.delete(`${environment.apiBase}/api/camera/CameraSession/${this.userId}/${this.camNumber}`)
        .subscribe(
          () => {
            console.log('Stream stopped successfully.');
          },
          (error) => {
            console.error('Failed to stop stream:', error);
          }
        );
      this.camNumber = null;
    }
  }

  private updateWatchStatus() {
    this.cameraSession();
  }

  private cameraSession() {

  const now = new Date();
  
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  this.timeStamp = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.0000000`;

  const payload = {
    userId: this.userId,
    cameraId: this.camNumber,
    timeStamp: this.timeStamp
  };

  const apiUrl = `${environment.apiBase}/api/camera/CameraSession?userId=${this.userId}&cameraId=${this.camNumber}&timeStamp=${this.timeStamp}`;
  console.log(payload);
  console.log("camera is watching");

  this.http.post(apiUrl, payload).subscribe({
    next: (response) => console.log('Watch status updated', response),
    error: (error) => console.error('Error updating watch status', error)
  });
  }

  ngOnDestroy() {
    this.stopWatchTracking();
    console.log('Stream Closed')
  }
  @HostListener('window:beforeunload', ['$event'])
  beforeunloadHandler(event: BeforeUnloadEvent): void {
    this.stopStream();
  }
  
  stopStream(): void {
    this.http.post(`${environment.apiBase}/api/camera/stop-stream?cameraId=${this.camNumber}`, { cameraId: this.camNumber })
        .subscribe(
          () => {
            console.log('Stream stopped successfully.');
          },
          (error) => {
            console.error('Failed to stop stream:', error);
          }
        );
      this.camNumber = null;
  }
  
}