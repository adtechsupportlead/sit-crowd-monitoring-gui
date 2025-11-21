import { AfterViewInit, Directive, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { NzNotificationModule, NzNotificationService } from 'ng-zorro-antd/notification';

import { environment } from 'src/environments/environment';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from '../app.service';

export const IMPORTS = [
    NzNotificationModule,
    NzModalModule,
]

// @Component({
//     selector: 'message',
//     template: `<div style="height:100%; width:100%; display:flex;align-items:center;justify-content:center; cursor:default; z-index:10">
//         <h1 style="color:#fff">{{message}}</h1>
//     </div>
//     `,
// })
// export class Message {
//     @Input() message;
// }

@Directive()
export abstract class BasicComponent implements OnInit, AfterViewInit, OnDestroy {
    protected destroy$: Subject<void> = new Subject<void>();
    protected isLoading: boolean = true;
    protected ref: NzModalRef<any>;

    protected connection: NzModalRef<any>;

    protected static initialised: boolean = false;
    protected loadingLoop;

    public permissions: any = {};
    public settings: any = {};

    public title;

    constructor(
        protected readonly toast: NzNotificationService,
        protected readonly modal: NzModalService,
        protected readonly appService: AppService,
    ) {
        window.addEventListener('online', () => this.setOnline());
        window.addEventListener('offline', () => this.setOffline());
    }

    ngOnInit() {
        this.setLoading(true);
    }

    ngAfterViewInit() {
        BasicComponent.initialised = true;
    }

    setOffline() {
        // console.log("here");
        this.connection = this.modal.error({
            nzTitle: 'Connection!',
            nzContent: 'You are Offline',
            nzMaskClosable: false,
            nzClosable: false,
            nzOkDisabled: true,
        });
    }

    setOnline() {
        if (this.connection)
            this.connection.destroy();
    }

    openDialog(component: any, title: string, onConfirm: (ref: any) => any = () => { }, onCancel: (ref: any) => any = () => { }, data?: any) {
        const dialogRef = this.modal.create({
            nzTitle: title,
            nzContent: component,
            nzMaskClosable: false,
            nzOnOk: onConfirm,
            nzOnCancel: onCancel,
            nzComponentParams: {
                InputData: data
            }
        });

        this.ref = dialogRef;

        return dialogRef;
    }
    // openDialog(component, data?:any, cancellable:boolean = true, classes:string = 'modal-50'): NbDialogRef<any> {
    //     const ref = this.dialog.open(component,{
    //         context: data,
    //         hasBackdrop: true,
    //         closeOnBackdropClick: cancellable,
    //         closeOnEsc: cancellable,
    //         dialogClass: classes
    //     });

    //     ref.componentRef.instance['ref'] = ref;

    //     return ref;
    // }

    showConfirmation(message: string, onConfirm: () => any, onCancel: () => any = () => { }) {
        this.ref = this.modal.confirm({
            nzTitle: 'Confirmation Required',
            nzContent: message,
            nzOkText: 'Confirm',
            nzOkType: 'primary',
            nzOkDanger: true,
            nzOnOk: onConfirm,
            nzCancelText: 'Cancel',
            nzOnCancel: onCancel
        });
    }

    showError(message: string, title: string = this.title, loadingIncomplete?: boolean) {
        this.toast.error(message, title, environment.toastError)

        if (!loadingIncomplete)
            this.setLoading(false);
    }

    showSuccess(message: string, title: string = this.title, loadingIncomplete?: boolean) {
        this.toast.success(message, title, environment.toastSuccess);

        if (!loadingIncomplete)
            this.setLoading(false);
    }

    setLoading(isLoading) {
        if (!BasicComponent.initialised && isLoading) {
            this.loadingLoop = setTimeout(() => {
                this.setLoading(isLoading);
            }, 500);
        } else {
            clearTimeout(this.loadingLoop);
            this.isLoading = isLoading;

            // if (isLoading && !this.ref) {
            //     try {
            //         this.ref = this.openDialog(Message,{
            //             message: 'Loading...'
            //         },false);
            //     } catch (e) {
            //         this.ref = null;
            //         if (!environment.production)
            //             console.log(e);
            //     }
            // } else if (!isLoading && this.ref) {
            //     this.ref.close();
            //     this.ref = null;
            // }

            if (isLoading && !this.appService.loading.value) {
                try {
                    this.appService.loading.next(true);
                } catch (e) {
                    if (!environment.production)
                        console.log(e);
                }
            } else if (!isLoading && this.appService.loading.value) {
                this.appService.loading.next(false);
            }
        }
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
}