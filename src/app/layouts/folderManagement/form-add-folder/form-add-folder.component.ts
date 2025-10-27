import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {User} from "../../../Models/user";
import {AuthService} from "../../../services/auth.service";
import {FolderService} from "../../../services/folder.service";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-form-add-folder',
  templateUrl: './form-add-folder.component.html',
  styleUrls: ['./form-add-folder.component.css']
})
export class FormAddFolderComponent implements OnInit {
  user : User;
  folderId: any;

  headerTitle : string = "Add New Folder: Organize Your Files with Ease !";
  descriptionHeader : string = "Welcome to the \"Add New Folder\" page.\n" +
    "Here, you can create a new folder to better organize your files.\n" +
    "Use the form below to give your folder a name, a description, and add tags to store it.\n" +
    "Once created, you can easily move files into the folder to keep them organized and easy to find.\n" +
    "With this simple form, you can efficiently manage your files and keep your account structured the way you want it.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-2.png";

  showNotification : boolean = false;
  constructor(private authService : AuthService,private folderService : FolderService,private activated:ActivatedRoute, private router:Router, private notifier: NotificationService) { }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) => {
      this.folderId = params.get('id');
    })
    this.user = new User();
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=>{
      this.user = res;
    })

  }

  Submit(data: any) {
    console.log(data);
    if(this.folderId != "null"){
        data.parent = this.folderId;
    }
    data.author = this.user.userId;
    console.log("data2",data);
    if(this.authService.getRole() == "SuperAdmin"){
      this.folderService.addFolder(data).subscribe((res:any)=>{
        if(this.folderId != "null"){
          this.router.navigate(["/layouts/folders/folderList/subFolder/"+this.folderId]);
        }else{
          this.router.navigate(["/layouts/folders/folderList"]);
        }
        this.notifier.onSuccess('Folder added successfully!')

       })
    }
    if(this.authService.getRole() == "Admin"){
      this.folderService.addFolderByProject(data).subscribe(()=>{
        if(this.folderId != "null"){
          this.router.navigate(["/layouts/folders/folderList/subFolder/"+this.folderId]);
        }else{
          this.router.navigate(["/layouts/folders/folderList"]);
        }
        this.notifier.onSuccess('Folder added successfully!')

      })
    }

  }
}
