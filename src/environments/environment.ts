// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { NzNotificationPlacement } from "ng-zorro-antd/notification";
console.log('Version:  SIT-Crowd-Monitoring-v2.0.0')

export const environment = {
  production: false,
  appName: 'skeleton',
  storage: 'sessionStorage',
  //apiBase: 'http://18.142.47.246:8013',
  apiBase: 'http://localhost:8011',
  iconicsGui: 'https://iconicsHomePage',
  version: '{BUILD_VERSION}',
  toastError: {
    nzPlacement: 'bottomRight' as NzNotificationPlacement,
    nzDuration: 6000,
    nzPauseOnHover: true,
  },
  toastSuccess: {
    nzPlacement: 'bottomRight' as NzNotificationPlacement,
    nzDuration: 4000,
    nzPauseOnHover: true,
  },
  // apiBase: 'http://54.199.228.15:99'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
