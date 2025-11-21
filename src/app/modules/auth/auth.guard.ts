import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';

import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    lastUrl:string;
    constructor(
      private service: AuthService,
      private router: Router
      ) {
    }

    canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.checkLogin().pipe(
      map(response => {
        if (response && response.user) {
          localStorage.setItem('User', response.user);
          localStorage.setItem('Role', response.role);
          return true;
        } else {
          this.router.navigate(['/auth/login'], {
            queryParams: { returnUrl: state.url }
          });
          return false;
        }
      }),
      catchError(() => {
        this.router.navigate(['/auth/login']);
        return of(false);
      })
    );
  }

  private checkLogin(): Observable<{user: string, role: string} | null> {
    const loginString = localStorage.getItem('loginString');
    //const loginString = 'Id1=716956434343&Id2=587331781795&Id3=570084540584&Id4=591643589538&Time=17:12';
    
    return this.service.getUserLogin(loginString).pipe(
      tap(response => {
        if (!response || !response.user) {
          throw new Error('No user returned');
        }
      }),
      catchError(err => {
        console.error('Login error:', err);
        return of(null);
      })
    );
  }

  // canActivate(
  //   next: ActivatedRouteSnapshot,
  //   state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
  //     return this.service.isAuthenticated(state.url)
  //       .pipe(
  //           tap(authenticated => {
  //             if (!authenticated)
  //               this.router.navigate(['auth/login']);
  //           }),
  //       );
  // }
}
