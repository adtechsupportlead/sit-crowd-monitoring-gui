import { ActivatedRoute, Router } from '@angular/router';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { AuthService } from '../auth.service';
import { FormTemplate } from 'src/app/templates/form.template';

@Component({
  selector: 'login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent extends FormTemplate implements OnInit {
  form:UntypedFormGroup;

  error: string;
  submitted: boolean;
  
  constructor(
    fb:UntypedFormBuilder,
    cd: ChangeDetectorRef,
    private auth: AuthService,
    private router: Router,
    private actRoute: ActivatedRoute
    ) { 
    super(fb, cd);
  }

  ngOnInit(): void {
    this.initForm({
      email: [Validators.required, Validators.email],
      password: Validators.required
    })

    this.actRoute.params.subscribe(params => {
      if (params.code)
        switch(params.code) {
          case 'status':
            this.error = 'Your account has been disabled';
            break;
          case 'session':
            this.error = 'Your session has expired';
            break;
        }
    });
  }

  login() {
    const data = this.form.value;
    this.submitted = true;
    this.error = null;
    
    this.auth.login(data['email'],data['password']).subscribe(
      res=>this.router.navigate([this.auth.lastUrl || '/']),
      err=> {
        this.submitted = false;
        this.error = err.message || 'Invalid username or password';
        this.form.get('password').setValue('');
      }
    );
  }

  castToObject(values:any) {
    return values;
  }
}
