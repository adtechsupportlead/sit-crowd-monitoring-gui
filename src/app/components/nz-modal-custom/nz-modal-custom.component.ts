import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzModalComponentTemplate } from 'src/app/templates/nz-modal-component.template';

@Component({
  selector: 'app-nz-modal-custom',
  templateUrl: './nz-modal-custom.component.html',
  styleUrls: ['./nz-modal-custom.component.scss']
})
export class NzModalCustomComponent extends NzModalComponentTemplate implements OnInit {

  constructor(protected modal: NzModalRef) {
    super(modal);
  }

  protected beforeSubmit(): void {
    
    this.modal.result = {
      name: 'test'
    }
    console.log("NzModalCustomComponent beforeSubmit");
  }

  ngOnInit(): void {
    console.log("NzModalComponentTemplate InputData: ", this.InputData);
  }
}
