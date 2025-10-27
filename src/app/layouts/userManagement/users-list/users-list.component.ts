import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent implements OnInit {
  UsersList : User[];
  user : User;
  titleModel : string =""
  firstName : string =""
  lastName : string =""
  headerTitle : string = "User List: View and Manage Your Account Members!";
  descriptionHeader : string = "Welcome to the \"User List\" page.\n" +
    "Here, you can view all the users associated with your account.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-4.png";
  page : number = 0;
  pages :Array<number>;

  showNoItems : boolean = false;
  constructor(private authService : AuthService, private notifier : NotificationService) { }

  ngOnInit(): void {
    this.getUsers();
  }

  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    this.getUsers();
  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      this.getUsers();
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      this.getUsers();
    }
  }

  getUsers(){
    this.authService.retrieveUsers(this.page).subscribe((res:any)=>{
      this.UsersList = res.content;
      this.pages =new Array(res.totalPages);
      if(this.UsersList.length == 0){
        this.showNoItems =true;
      }
    })
  }
  getUser(u: User) {
      this.user = u;
      this.firstName = u.firstName;
      this.lastName = u.lastName;
      if(u.enabled == true){
        this.titleModel = "Disable";
      }else{
        this.titleModel = "Enable";
      }
  }


  disableUser() {
    this.authService.disableUser(this.user.email).subscribe((res:any)=>{
      this.notifier.onWarning(res.message)
      this.ngOnInit()
    })
  }

  enableUser() {
    this.authService.enableUser(this.user.email).subscribe((res:any)=>{
      this.notifier.onSuccess(res.message)
      this.ngOnInit()
    })
  }
}
