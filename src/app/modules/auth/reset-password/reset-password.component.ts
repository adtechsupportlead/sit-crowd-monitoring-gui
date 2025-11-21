import { ActivatedRoute, Router } from '@angular/router';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { AuthService } from '../auth.service';
import { FormTemplate } from 'src/app/templates/form.template';

@Component({
  selector: 'reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent extends FormTemplate implements OnInit {
  form:UntypedFormGroup;

  error: string;
  token: string;

  submitted: boolean;
  success: boolean;

  policies:any;

  constructor(
    fb:UntypedFormBuilder,
    cd: ChangeDetectorRef,
    private auth: AuthService,
    private router: Router,
    private activated: ActivatedRoute
    ) { 
    super(fb, cd);
  }

  ngOnInit(): void {
    this.activated.params.subscribe(params=>{
      if (params?.token) {
        this.token = params.token;

        this.initForm({
          token: Validators.required,
          password: Validators.required,
          conpwd: Validators.required
        }, null, { Validators: this.checkMatch });
      }
      else
        this.error = 'Invalid token, please contact your admin';
    });
  }



  checkMatch() {
    const password = this.form?.controls.password.value;
    const passwordConfirmation = this.form?.controls.conpwd.value;

    return password === passwordConfirmation ? null : { passwordsNotEqual: true }  
  }

  reset() {
    const data = this.form.value
    this.submitted = true;
    this.auth.reset(data['token'],data['conpwd']).subscribe(
      res=>{
        this.success = true;

        setTimeout(()=>{
          this.router.navigate(['auth/login']);
        },2000);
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
