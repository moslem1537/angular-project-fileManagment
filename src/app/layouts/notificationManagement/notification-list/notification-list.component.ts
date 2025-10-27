import {Component, OnInit, ViewChild} from '@angular/core';
import {NotificationService} from "../../../services/notification.service";
import {User} from "../../../Models/user";
import {AuthService} from "../../../services/auth.service";
import {NavbarComponent} from "../../../shared/components/navbar/navbar.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.css']
})
export class NotificationListComponent implements OnInit {
  user: User;
  notificationList: any;

  constructor(private notificationService: NotificationService, private authService: AuthService, private router: Router) {
  }

  ngOnInit(): void {
    this.user = new User()
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res: any) => {
      this.user = res;
      this.getAllNotificationByUser();
    })
  }

  getAllNotificationByUser() {
    this.notificationService.getUserNotificationByUser(this.user.userId).subscribe((res: any) => {
      this.notificationList = res;
      console.log("this.notificationList", this.notificationList)
    });
  }

  updateUserNotificationToAllSeenByUser() {
    this.notificationService.updateUserNotificationToAllSeenByUser(this.user.userId).subscribe((res: any) => {
      this.ngOnInit();
      this.callNavbarFunction();
    });
  }

  @ViewChild('NavbarRef') navbar!: NavbarComponent;

  callNavbarFunction() {
    this.navbar.notificationNotSeenList;
    this.navbar.notificationSeenList;
  }

  navigateToDocumentOrFolder(data: any) {
    if(data.seen){
      if (data.notification.document != null) {
        this.router.navigate(['/layouts/folders/retrieveDocument/', data.notification.document.documentId]);
      } else {
        this.router.navigate(['/layouts/folders/folderList/subFolder', data.notification.folder.folderId])
      }
    }else{
      this.notificationService.updateNotificationViewed(data.user.userId, data.notification.notificationId).subscribe(() => {
        if (data.notification.document != null) {
          this.router.navigate(['/layouts/folders/retrieveDocument/', data.notification.document.documentId]);
        } else {
          this.router.navigate(['/layouts/folders/folderList/subFolder', data.notification.folder.folderId])
        }
      })
    }
   /* if()
    this.notificationService.updateNotificationViewed(data.user.userId, data.notification.notificationId).subscribe(() => {
      if (data.notification.document != null) {
        this.router.navigate(['/layouts/folders/retrieveDocument/', data.notification.document.documentId]);
      } else {
        this.router.navigate(['/layouts/folders/folderList/subFolder', data.notification.folder.folderId])
      }
    })*/
  }


}
