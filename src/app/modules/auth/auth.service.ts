import { Injectable, PLATFORM_ID, Inject  } from '@angular/core';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { User } from 'src/app/models/class/User';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private user: User;
  public lastUrl: string = "/";
  
  private headers: Headers;
    
  constructor(
      @Inject(PLATFORM_ID) private platformId: Object,
      private http:HttpClient,
      private router: Router
  ){
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('Access-Control-Allow-Origin','*');
    this.getUser();
  } 

  public isAuthenticated(url):Observable<boolean> {
    return new Observable<boolean>(ob => {
      this.lastUrl = url;

      ob.next(this.user != undefined);
    }) 
  }

  public getUser() {
    try{
      if (!this.user && isPlatformBrowser(this.platformId)){
        let user = JSON.parse(window[environment.storage].getItem(`${environment.appName}-auth`));

        if (user)
          this.user = user;
      }
    }
    catch (e){
      console.log(e);
    }
    finally{
      return this.user ? JSON.parse(JSON.stringify(this.user)) : null;
    }
  }

  public login(uname:string,pwd:string): Observable<boolean> {
    let url = `/user/login`;

    return new Observable<boolean>(observer => {
      this.http.post(url,{
        email: uname,
        password: pwd
      })
        .subscribe(
          (res:any) => {
            this.user = new User(res);

            if (isPlatformBrowser(this.platformId)) {
              window[environment.storage].setItem(`${environment.appName}-auth`,JSON.stringify(res));
            }
            observer.next(true);
          },
          (err:Error) => observer.error(err['error'])
        )
    });
  }

  logout() {
    if (isPlatformBrowser(this.platformId)){
      window[environment.storage].removeItem(`${environment.appName}-auth`);
    }

    this.user = undefined;
    this.router.navigate(['/auth']);
  }

  forgot(email:string):Observable<boolean> {
    let url = `/user/forget-password`;

    return new Observable<boolean>(observer=>{
      this.http.post(url,{ email:email })
        .subscribe(
          res => {
            this.user = undefined;
            observer.next(true);
          },
          (err:Error) => observer.error(false)
        )
    });
  }

  reset(token:string, conpwd:string):Observable<boolean> {
    let url = `/user/change-password`;

    return new Observable<boolean>(observer=>{
      this.http.post(url,{
        token: token,
        new_password: conpwd
      },)
        .subscribe(
          res => {
            this.user = undefined;
            observer.next(true);
          },
          (err:Error) => observer.error(false)
        )
    });
  }

  getUserLogin(loginString: string): Observable<any> {
        const encryptedString = encodeURIComponent(loginString);
        return this.http.get(`${environment.apiBase}/api/user/${encryptedString}`);
  }
}
