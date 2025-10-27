import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent implements OnInit {
  mailSent : boolean = false;
  showAlert : boolean = false;
  message : string;
  showSpinner: boolean = false;
  constructor(private authService : AuthService) { }

  ngOnInit(): void {
  }

  submit(body:any){
    this.showSpinner= true;
    this.authService.forgetPassword(body.email).subscribe((res: any)=>{
      if(res.status == 200){
        this.showSpinner= false;
        this.mailSent = true ;
      }
      else {
        this.showAlert= true
        this.message= res.message;
        this.showSpinner= false;
      }


    })
  }

}
