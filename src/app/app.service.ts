import { Injectable, OnDestroy } from '@angular/core';

import { AuthService } from './modules/auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AppService implements OnDestroy{
    public sidebarTimeout: any;
    
    private destroy$: Subject<void>;
    private appSettings:any = {};
    loading: BehaviorSubject<boolean>;

    constructor(
        private auth: AuthService,
        private http: HttpClient
    ) {
        this.destroy$ = new Subject<void>();
        this.loading = new BehaviorSubject(false);

        if (!this.appSettings) {
            const localData = localStorage.getItem(`${environment.appName}-settings`);

            if (localData) {
                this.appSettings = JSON.parse(localData);
            }
        }
    }

    init() {
        return this.loadConfig();
    }

    public loadConfig() {
        return this.http.get('/assets/config.json')
        .toPromise()
        .then((data: any) => {
            environment.apiBase = data.apiUrl;
            environment.iconicsGui = data.iconicsGui;
        });
    }

    logout():void {
        this.auth.logout();
    }

    get user() {
        return this.auth.getUser();
    }

    get settings() {
        return this.appSettings;
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
        this.loading.next(false);
        this.loading.complete();
    }
}