import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { AuthService } from '../auth.service';
import { FormTemplate } from 'src/app/templates/form.template';

@Component({
  selector: 'forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent extends FormTemplate implements OnInit {
  form:UntypedFormGroup;

  error: string;
  submitted: boolean;
  success:boolean;
  
  constructor(fb:UntypedFormBuilder, cd: ChangeDetectorRef, private auth: AuthService,) { 
    super(fb, cd);

    this.initForm({
      email: [Validators.required, Validators.email]
    });
  }

  ngOnInit(): void {
  }

  forgot() {
    const data = this.form.value
    this.submitted = true;
    this.auth.forgot(data['email']).subscribe(
      res=>{
        this.success = true;
      },
      err=> {
        this.submitted = false;
        this.error = err.message;
      }
    );
  }

  castToObject(values:any) {
    return values;
  }
}
