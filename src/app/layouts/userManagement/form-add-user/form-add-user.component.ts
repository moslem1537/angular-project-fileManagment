import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-form-add-user',
  templateUrl: './form-add-user.component.html',
  styleUrls: ['./form-add-user.component.css']
})
export class FormAddUserComponent implements OnInit {
  showSpinner: boolean = false;
  headerTitle : string = "Add User - Register for an Account!";
  descriptionHeader : string = "Welcome to our registration page!\nHere, you can easily create a new user account by filling out the form below.";

  imageUrl : string =   "./assets/img/icons/spot-illustrations/corner-4.png";

  constructor(private authService : AuthService, private router:Router, private notifier: NotificationService) { }

  ngOnInit(): void {
  }


  Submit(data: any) {
    this.showSpinner= true;
    this.authService.addAdmin(data).subscribe((res:any)=>{
      if(res.status == 200){
        this.showSpinner= false;
        this.notifier.onSuccess(res.message);
        this.router.navigate(["/layouts/users/usersList"]);
      }else {
        this.showSpinner =false;
        this.notifier.onError(res.message);

      }
    })
  }
}
