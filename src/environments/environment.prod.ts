import { NzNotificationPlacement } from "ng-zorro-antd/notification";
export const environment = {
  production: true,
  appName: 'skeleton',
  storage: 'sessionStorage',
  apiBase: 'http://localhost:8011',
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
