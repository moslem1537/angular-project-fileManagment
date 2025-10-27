import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {Router} from "@angular/router";
import {User} from "../../../Models/user";

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {
  user : User
  headerTitle : string = "Profile Settings!";
  descriptionHeader : string = "Welcome to the profile settings page.\n" +
    "Here, you can customize your profile settings.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-1.png";
  constructor(private authService : AuthService,private router:Router) { }

  ngOnInit(): void {
    this.user = new User();
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=>{
      this.user = res;
    })
  }

  saveChange(data:any ) {
      this.authService.updateUserProfile(data,this.user.email).subscribe((res:any)=>{
        this.router.navigate(["/layouts/settings"])
      })
  }
}
