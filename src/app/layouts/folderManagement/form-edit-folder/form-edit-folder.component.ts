import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";
import {FolderService} from "../../../services/folder.service";
import {NotificationService} from "../../../services/notification.service";
import {ProjectService} from "../../../services/project.service";

@Component({
  selector: 'app-form-edit-folder',
  templateUrl: './form-edit-folder.component.html',
  styleUrls: ['./form-edit-folder.component.css']
})
export class FormEditFolderComponent implements OnInit {
  selected: any;
  folderId: any;
  folder: any;
  folderList: any;
  idParent: any;

  roleUser: any;

  headerTitle: string = "Edit Folder: Customize Your File Organization !";
  descriptionHeader: string = "Welcome to the \"Edit Folder\" page.\n" +
    "Here, you can customize and manage the folders.\n" +
    "Use the form below to make any necessary changes.\n" +
    "You can update the folder's name, description, or add/remove tags to help with organization.\n" +
    "With this easy-to-use form, you can efficiently customize your file organization.";
  imageUrl: string = "./assets/img/icons/spot-illustrations/corner-2.png";

  constructor(private authService: AuthService, private folderService: FolderService, private projectService: ProjectService, private router: Router, private activated: ActivatedRoute, private notifier: NotificationService) {
  }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) => {
      this.folderId = params.get('id');
      this.idParent = params.get('idParent');
    })

    this.folderService.RetrieveFolder(this.folderId).subscribe((res: any) => {
      this.folder = res.body;
    })
    this.getValidMoveFolders();


  }


  getValidMoveFolders() {
    if (this.roleUser == "SuperAdmin") {
      this.folderService.getValidMoveFolders(this.folderId).subscribe((res: any) => {
        this.folderList = res;
        const currentFolder = this.folderList.indexOf(this.folderList.filter(x => x.folderId == this.folder.folderId)[0]);
        this.folderList.splice(currentFolder, 1);
        if (this.idParent != null) {
          this.folderService.RetrieveFolder(this.idParent).subscribe((res: any) => {
            this.selected = res.body.folderId;
          })
        }

      })
    }
    if (this.roleUser == "Admin") {
      this.projectService.getValidMoveFoldersByProject(this.folderId).subscribe((res: any) => {
        this.folderList = res;
        const currentFolder = this.folderList.indexOf(this.folderList.filter(x => x.folderId == this.folder.folderId)[0]);
        this.folderList.splice(currentFolder, 1);
        if (this.idParent != null) {
          this.folderService.RetrieveFolder(this.idParent).subscribe((res: any) => {
            this.selected = res.body.folderId;
          })
        }

      })
    }
  }


  Submit(data: any) {
    if (data.parent == undefined) {
      delete data.parent;
    }
    if (this.selected == "null") {
      data.parent = null
    }
    if (this.roleUser == "SuperAdmin") {
      this.folderService.updateFolder(this.folderId, data).subscribe((res: any) => {
        if (res.status == 200) {
          if (data.parent == null) {
            this.router.navigate(["/layouts/folders/folderList"]);
          } else {
            if (this.idParent != "null") {
              this.router.navigate(["/layouts/folders/folderList/subFolder/" + data.parent]);
            } else {
              this.router.navigate(["/layouts/folders/folderList"]);
            }
          }
          this.notifier.onSuccess(res.message)
        }
        if(res.status == 400){
          this.notifier.onError(res.message)
        }
      })
    }
    if(this.roleUser == "Admin"){
      this.projectService.updateFolderByProjectForAdmin(this.folderId, data).subscribe((res: any) => {
        if (res.status == 200) {
          if (data.parent == null) {
            this.router.navigate(["/layouts/folders/folderList"]);
          } else {
            if (this.idParent != "null") {
              this.router.navigate(["/layouts/folders/folderList/subFolder/" + data.parent]);
            } else {
              this.router.navigate(["/layouts/folders/folderList"]);
            }
          }

          this.notifier.onSuccess(res.message)
        }
        if(res.status == 400){
          this.notifier.onError(res.message)
        }
      })
    }
  }
}
