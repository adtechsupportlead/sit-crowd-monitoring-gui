import { Directive, OnInit, ViewChild } from "@angular/core";

import { ComponentTemplate } from "./component.template";
import { DataTableDirective } from "angular-datatables";
import { DataTablesResponse } from "../models/interface";
import { HttpClient } from "@angular/common/http";
import { Subject } from "rxjs";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalService } from "ng-zorro-antd/modal";
import { AppService } from "../app.service";

export const options: DataTables.Settings = {
  paging: false,
  searching: false,
  info: false,
};

@Directive()
export abstract class AngularTableComponentTemplate extends ComponentTemplate implements OnInit {
  @ViewChild(DataTableDirective, { static: false }) protected dtElement: DataTableDirective;
  protected dtTrigger: Subject<any> = new Subject<any>();
  protected dtOptions: DataTables.Settings = {};

  protected configuration;

  constructor(
    protected readonly toast: NzNotificationService,
    protected readonly modal: NzModalService,
    protected readonly appService: AppService,
    private readonly http: HttpClient
) {
    super(toast, modal, appService);
  }

  ngOnInit() {
    this.dtOptions = {
      dom: '<"top">p>rt<"clear">',
      pageLength: 10,
      serverSide: true,
      autoWidth: false,
      deferLoading: 0,
      language: {
        lengthMenu: "Show _MENU_",
        paginate: {
          first: "First",
          last: "Last",
          next: '<span class="iconify" data-icon="bx:bxs-chevron-right" data-inline="false" style="color:#3D3D4C;" data-width="0.9375rem" data-height="0.9375rem"></span>',
          previous:
            '<span class="iconify" data-icon="bx:bxs-chevron-left" data-inline="false" style="color:#3D3D4C;" data-width="0.9375rem" data-height="0.9375rem"></span>',
        },
        searchPlaceholder: "Search",
        search: "",
      },
      ajax: (dataTablesParameters: any, callback) => {
        this.http
          .post<DataTablesResponse>(
            this.getPreparedURL(),
            dataTablesParameters
          )
          .subscribe((resp) => {
            this.data = resp["data"];

            callback({
              recordsTotal: resp["recordsTotal"],
              recordsFiltered: resp["recordsFiltered"],
              data: [],
            });
          },
            // err => this.showError(this.tableLoadError, this.title)
          );
      },
      columns: this.columns,
      order: this.order,
      preDrawCallback: () => this.preDrawCallback(),
      drawCallback: () => this.drawCallback(),
      initComplete: () => this.initComplete(),
    };
  }

  abstract getPreparedURL(): string;

  abstract get tableLoadError(): string;

  abstract get columns(): any;

  abstract get order(): any;

  preDrawCallback() {
    this.setLoading(true);
  }

  drawCallback() {
    this.setLoading(false);
  }

  initComplete() { }

  toggle(checked: boolean, index: number) {
    this.data[index].checked = checked;
  }

  toggleAll(checked: boolean) {
    for (let i = 0; i < this.data.length; i++) {
      this.data[i].checked = checked;
    }
  }

  protected updateTable() {
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance
        .search(this.configuration?.search || '')
        .draw();
    });
  }

  protected update(data: any) {
    this.configuration = data;
    this.updateTable();
  }

  get checked() {
    return this.data.filter(x => x.checked).map(x => x.id) || [];
  }
}