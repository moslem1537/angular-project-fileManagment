import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";
import {NotificationService} from "../../../services/notification.service";
import {FolderService} from "../../../services/folder.service";
/*
import { WebSocket } from "ws";
*/

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  user: User;
  notificationList: any;
  notificationSeenList: any;
  notificationNotSeenList: any;

/*
  ws: WebSocket;
*/

  constructor(private router: Router, private authService: AuthService, private notificationService: NotificationService, private folderService: FolderService) {
  }

  ngOnInit(): void {
    this.user = new User()
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res: any) => {
      this.user = res;
      this.getAllNotificationByUser();
      this.getFirstUserNotificationsSeenByUser();
      this.getFirstTwoUserNotificationsNotSeenByUser();
   /*   this.initWebSocket();*/
    })


  }

  logout() {
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    this.router.navigate(['/logout'])
  }

  getAllNotificationByUser() {
    this.notificationService.getUserNotificationByUser(this.user.userId).subscribe((res: any) => {
      this.notificationList = res;
    });
  }

  public getFirstUserNotificationsSeenByUser() {
    this.notificationService.getFirstUserNotificationsSeenByUser(this.user.userId).subscribe((res: any) => {
      this.notificationSeenList = res;
    });
  }

  public getFirstTwoUserNotificationsNotSeenByUser() {
    this.notificationService.getFirstTwoUserNotificationsNotSeenByUser(this.user.userId).subscribe((res: any) => {
      this.notificationNotSeenList = res;
    });
  }

  updateUserNotificationToAllSeenByUser() {
    this.notificationService.updateUserNotificationToAllSeenByUser(this.user.userId).subscribe((res: any) => {
      this.ngOnInit();
    });
  }

  navigateToDocumentOrFolder(data: any) {
    console.log("data", data);
    this.notificationService.updateNotificationViewed(data.user.userId, data.notification.notificationId).subscribe(() => {
      if (data.notification.document != null) {
        this.router.navigate(['/layouts/folders/retrieveDocument/', data.notification.document.documentId]);
      } else {
        this.router.navigate(['/layouts/folders/folderList/subFolder', data.notification.folder.folderId])
      }
    })
  }

  ////////////////////////////
  /*initWebSocket() {
    this.ws = new WebSocket("ws://localhost:8080/api/v1/notifications");
    this.ws.onopen = () => {
      console.log("Websocket opened");
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data.toString());
      console.log("Received notification", data);
      this.getAllNotificationByUser();
    };
  }*/
  ///////////////////////////
}
