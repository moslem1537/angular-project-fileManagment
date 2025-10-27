import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";
import {User} from "../../../Models/user";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-form-edit-user',
  templateUrl: './form-edit-user.component.html',
  styleUrls: ['./form-edit-user.component.css']
})
export class FormEditUserComponent implements OnInit {
  user : User;
  emailUser:any;
  selected : string;
  headerTitle : string = "Edit User Profile - Update User Account Information!";
  descriptionHeader : string = "Modify the user profile with ease.\n" +
    "Use the form below to update the user personal information.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-4.png";
  constructor(private authService : AuthService, private router:Router,private activated:ActivatedRoute, private notificationService :NotificationService) { }

  ngOnInit(): void {
    this.user = new User();
    this.activated.paramMap.subscribe((params) => {
      this.emailUser = params.get('email');
      this.authService.retrieveUser(this.emailUser).subscribe(
        (data:any) => {
          this.user = data.body;
          this.selected=this.user.role;
        }
      )
    })

  }
  updateUser(data: any) {
    this.authService.editUser(data,this.emailUser).subscribe((res:any)=>{
      if(res.status == 200){
        this.notificationService.onSuccess(res.message)
        this.router.navigate(["/layouts/users/usersList"]);
      }else {
        this.notificationService.onError(res.message)
      }

    })
  }

}
