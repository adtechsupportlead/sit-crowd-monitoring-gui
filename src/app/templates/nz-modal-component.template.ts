import { Component, Input, OnInit } from "@angular/core";
import { NzModalRef } from "ng-zorro-antd/modal";

@Component({
  selector: 'nz-modal-component-template',
  template: `{{InputData}}`
})
export abstract class NzModalComponentTemplate implements OnInit {
  @Input() InputData: any;

    constructor(
        protected modal: NzModalRef
    ) { }

  ngOnInit(): void { }

  protected destroyModal(): void {
    this.modal.destroy();
  }

  protected beforeCancel() {} //override this

  cancel(): void {
    this.beforeCancel();
    this.modal.triggerCancel();
    this.destroyModal();
  }

  protected beforeSubmit() {} //override this

  submit(): void {
    this.beforeSubmit()
    this.modal.triggerOk();
    this.destroyModal();
  }
}