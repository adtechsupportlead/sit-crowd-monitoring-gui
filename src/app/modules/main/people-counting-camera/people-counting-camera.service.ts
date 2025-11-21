import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PeopleCountingCameraService {
  
  constructor(private http: HttpClient) { }

  getCamera(){
    return this.http.get(`${environment.apiBase}/api/camera`);
  }
  getImage(camera: string): Observable<string> {
    return this.http.get(`${environment.apiBase}/api/camera/base64?cameraId=${camera}`, {
      responseType: 'text'  // Important for base64 responses
    });
  } 
}
