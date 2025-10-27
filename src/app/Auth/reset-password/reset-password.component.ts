import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  email : any;
  token: any;
  showResetForm : boolean = true;
  showAlert : boolean = false;

  message : string;
  constructor(private authService: AuthService, private router:Router,private activated:ActivatedRoute) { }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) => {
      this.email = params.get('email');
      this.token = params.get('token');
    })
  }

  onSubmit(data: any) {
    data.token = this.token;
    data.email = this.email;

    this.authService.resetPassword(data).subscribe((res:any)=>{
      if(res.status == 200){
        this.showResetForm = false ;
      }
      else {
        this.showAlert= true
        this.message= res.message;
      }
    })
  }

}
