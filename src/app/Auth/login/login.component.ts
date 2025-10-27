import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {AuthService} from "../../services/auth.service";
import {NotificationService} from "../../services/notification.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  showAlert : boolean = false;
  showSpinner :boolean;
  constructor(private router : Router, private authService : AuthService, private notifier: NotificationService) { }

  ngOnInit(): void {
  }


  login(body:any){
    this.authService.login(body.value.email,body.value.password).subscribe( (res :any) => {
      this.showSpinner= true;
      if(res.status ==200){
        this.authService.setToken(res.token)
        this.authService.retrieveUserConnected(res.token).subscribe((res:any)=>{
          this.authService.setRole(res.role);
          this.notifier.onSuccess('Welcome back !')
          this.router.navigate(['/layouts/home']);
        });
        this.showSpinner=false;

      }
      else {
        this.showAlert = true;
        this.notifier.onError(res.message)
        this.showSpinner= false;
      }

    })
  }
}
