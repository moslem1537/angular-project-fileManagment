import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  user : User

  headerTitle : string = "Profile Settings!";
  descriptionHeader : string = "Welcome to the profile settings page.\n" +
    "Here, you can customize your profile settings.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-1.png";
  constructor(private authService : AuthService) { }

  ngOnInit(): void {
    this.user = new User();
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=>{
        this.user = res;
    })
  }

}
