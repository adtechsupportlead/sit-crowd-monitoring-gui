import { Directive, OnDestroy, ViewChild } from '@angular/core';

import { BasicComponent } from './basic-component.template';
import { Subject } from 'rxjs';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from '../app.service';

@Directive({})
export abstract class ComponentTemplate extends BasicComponent implements OnDestroy {
    public destroy$: Subject<void>;
    public data: Array<any> = [];

    constructor(
        protected readonly toast: NzNotificationService,
        protected readonly modal: NzModalService,
        protected readonly appService: AppService,
    ) {
        super(toast, modal, appService);
        this.destroy$ = new Subject<void>();
    }

    setTableData(data: Array<any>): void {
        this.data = data.map(x => this.getRowValues(x));
    }

    addBulk(data: Array<any>): void {
        let item = JSON.parse(JSON.stringify(this.data));
        item = [...item, ...data.map(x => this.getRowValues(x))];
        this.data = item;
    }

    addTableItem(data: any): void {
        let item = JSON.parse(JSON.stringify(this.data));
        item.push(this.getRowValues(data));
        this.data = item;
    }

    editTableItem(data: any, dataset?: Array<any>): Array<any> {
        let tableData: Array<any> = JSON.parse(JSON.stringify(dataset ? dataset : this.data));
        let index = tableData.findIndex(x => x.id == data.id);
        tableData.splice(index, 1, this.getRowValues(data));

        if (!dataset)
            this.data = tableData;

        return tableData;
    }

    removeTableItem(data: any, dataset?: Array<any>): Array<any> {
        let tableData: Array<any> = dataset ? dataset : this.data;
        let index = tableData.findIndex(x => x.id == data.id);
        tableData.splice(index, 1);

        if (!dataset)
            this.data = tableData;

        return tableData;
    }

    abstract getRowValues(row: any)

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
}