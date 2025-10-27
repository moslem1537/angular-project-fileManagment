import {Component, OnInit} from '@angular/core';
import {DocumentService} from "../../../services/document.service";
import {ActivatedRoute, Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";
import {HttpEvent, HttpEventType} from "@angular/common/http";
import {saveAs} from 'file-saver';
import {AuthService} from "../../../services/auth.service";
import {ProjectService} from "../../../services/project.service";
import {FolderService} from "../../../services/folder.service";

@Component({
  selector: 'app-form-edit-document',
  templateUrl: './form-edit-document.component.html',
  styleUrls: ['./form-edit-document.component.css']
})
export class FormEditDocumentComponent implements OnInit {
  folderId: any;
  documentId: any;
  activeOrArchive: any;
  document: any;
  roleUser: any;

  selected: any;
  folderList: any;
  file: File;
  filenames: string[] = [];
  fileStatus = {status: '', requestType: '', percent: 0};

  headerTitle: string = "Edit Document: Update and Manage Your Files with Ease !";
  descriptionHeader: string = "Welcome to the \"Edit Document\" page.\n" +
    "Here, you can update and manage the files.\n" +
    "With this easy-to-use form, you can efficiently manage your files.";
  imageUrl: string = "./assets/img/icons/spot-illustrations/corner-2.png";

  constructor(private authService: AuthService, private projectService : ProjectService, private documentService: DocumentService, private router: Router, private activated: ActivatedRoute, private notifier: NotificationService, private folderService :FolderService) {
  }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) => {
      this.folderId = params.get('idFolder');
      this.documentId = params.get('idDocument');
      this.activeOrArchive = params.get('activeOrArchive');
    })
    this.documentService.retrieveDocument(this.documentId).subscribe((res: any) => {
      this.document = res.body;
    })
    this.getMoveFolders();
  }

  onChangeFiles(event: any): void {
    this.file = event.target.files[0];
    console.log(this.file);
  }

  getMoveFolders(){
    if (this.roleUser == "SuperAdmin") {
      this.folderService.retrieveAllActiveFolders().subscribe((res:any)=>{
        this.folderList = res;
        this.selected = this.folderId;
      })
    }
    if (this.roleUser == "Admin") {
      this.projectService.retrieveAllActiveFoldersByProjectForAdmin().subscribe((res:any)=>{
        this.folderList = res;
        this.selected = this.folderId;
      })
    }

  }
  Submit(data: any) {
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);
    console.log("data.folder",data.folder);

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('tags', data.tags);
    if (this.file) {
      formData.append('file', this.file);
    } else {
      const emptyFile = new Blob([], {type: 'application/octet-stream'});
      formData.append('file', emptyFile);
    }
    if(data.folder != "null"){
      formData.append('folder', data.folder);
    }
    if(data.folder  == "null"){
      console.log("rahi null")
      console.log("rahi null")
      console.log("rahi null")
      console.log("rahi null")
      formData.append('folder', "null");
    }
    if (this.roleUser == "SuperAdmin") {
      console.log("superAdmin")
      this.documentService.updateDocument(formData, this.documentId).subscribe((event: any) => {
        this.reportProgressAndResponse(event);
      })
    }
    if (this.roleUser == "Admin") {
      console.log("admin")
      this.documentService.updateDocumentByProject(formData, this.documentId).subscribe((event: any) => {
        this.reportProgressAndResponse(event);
      })
    }

  }

  reportProgressAndResponse(event: any) {
    this.reportProgress(event);

    if (this.fileStatus.status == 'done') {
      console.log("event.body", event.body)
      if (event.body.status == 200) {
        if (this.activeOrArchive == "active") {
          if (this.folderId != "null") {
            this.router.navigate(["/layouts/folders/folderList/subFolder/" + this.folderId]);
            this.notifier.onSuccess(event.body.message)
          } else {
            this.router.navigate(["/layouts/folders/folderList"]);
            this.notifier.onSuccess(event.body.message)
          }
        } else {
          if (this.folderId != "null") {
            this.router.navigate(["/layouts/folders/folderArchiveList/subFolder/" + this.folderId]);
          } else {
            this.router.navigate(["/layouts/folders/folderArchiveList"]);
          }
        }
      } else {
        this.notifier.onError(event.body.message)
      }
    }
  }

  private reportProgress(httpEvent: HttpEvent<string[] | Blob | any>): void {
    switch (httpEvent.type) {
      case HttpEventType.UploadProgress:
        this.updateStatus(httpEvent.loaded, httpEvent.total!, 'Uploading... ');
        break;
      case HttpEventType.ResponseHeader:
        console.log('Header returned', httpEvent);
        break;
      case HttpEventType.Response:
        if (httpEvent.body instanceof Array) {
          this.fileStatus.status = 'done';
          for (const filename of httpEvent.body) {
            this.filenames.unshift(filename);
          }
        } else if (httpEvent.body instanceof Blob) {
          const contentType = httpEvent.headers.get('Content-Type');
          if (contentType === 'application/json') {
            console.log('invalid file type')
          } else {
            saveAs(new File([httpEvent.body!], httpEvent.headers.get('File-Name')!,
              {type: `${contentType};charset=utf-8`}));
          }
        }
        this.fileStatus.status = 'done';
        break;
      default:
        console.log(httpEvent);
        break;

    }
  }

  private updateStatus(loaded: number, total: number, requestType: string): void {
    this.fileStatus.status = 'progress';
    this.fileStatus.requestType = requestType;
    this.fileStatus.percent = Math.round(100 * loaded / total);
  }
}
