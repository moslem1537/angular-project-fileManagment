import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {
  email : string
  message : string;

  headerTitle : string = "Profile Settings!";
  descriptionHeader : string = "Welcome to the profile settings page.\n" +
    "Here, you can customize your profile settings.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-1.png";
  constructor(private authService :AuthService,private router:Router, private notificationService : NotificationService) { }

  ngOnInit(): void {
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=>{
      this.email = res.email;
    })
  }

  changePassword(data: any) {
    data.email =this.email;
    this.authService.changePassword(data).subscribe((res:any)=>{
      if(res.status == 200){
        this.notificationService.onSuccess(res.message)
        this.router.navigate(["/layouts/settings"])
      }else {
        this.notificationService.onError(res.message)

      }

    })
  }
}
