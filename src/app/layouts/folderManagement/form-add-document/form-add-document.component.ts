import { Component, OnInit } from '@angular/core';
import {DocumentService} from "../../../services/document.service";
import {ActivatedRoute, Router} from "@angular/router";
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";
import {HttpErrorResponse, HttpEvent, HttpEventType, HttpResponse} from "@angular/common/http";
import {saveAs} from 'file-saver';
import {NotifierService} from "angular-notifier";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-form-add-document',
  templateUrl: './form-add-document.component.html',
  styleUrls: ['./form-add-document.component.css']
})
export class FormAddDocumentComponent implements OnInit {
  user : User;
  folderId: any;

  files : File[];

  filenames: string[] = [];
  fileStatus = { status: '', requestType: '', percent: 0 };

  headerTitle : string = "Add New Document: Upload and Store Your Files with Ease!";
  descriptionHeader : string = "Welcome to the Add New Document page.\nHere, you can upload and store new files to your account.\nUse the form below to select a file from your computer and upload it to the appropriate folder.\n Once uploaded, your document will be securely stored in your account and easily accessible whenever you need it. \nWith this easy-to-use form, you can efficiently manage your files and keep your account organized.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-2.png";

  document :any;
  showForm :boolean = false ;

  constructor(private authService : AuthService,private documentService : DocumentService,private activated:ActivatedRoute, private router:Router, private notifier: NotificationService) { }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) => {
      this.folderId = params.get('id');
    })
    this.user = new User();
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=>{
      this.user = res;
    })
  }

  onChangeFiles(event :any): void {
    this.files = event.target.files;
  }

  uploadFiles() {
    const formData = new FormData();
    for (const file of this.files)
    {
      formData.append('files', file, file.name);
    }
    if(this.authService.getRole() == "SuperAdmin") {
      this.documentService.addDocument(formData, this.folderId, this.user.userId).subscribe(
        (event: any) => {
          console.log(event);
          this.resportProgress(event);
          if (this.fileStatus.status == 'done') {
            this.document = event.body.body;
            this.notifier.onSuccess(event.body.message)
            this.router.navigate(["/layouts/folders/folderList/subFolder/" + this.folderId]);
          }
        },
        (error: HttpErrorResponse) => {
          console.log(error);
        },
        () => {
        })
    }
    if(this.authService.getRole() == "Admin"){
      this.documentService.addDocumentsByProject(formData, this.folderId).subscribe(
        (event: any) => {
          console.log(event);
          this.resportProgress(event);
          if (this.fileStatus.status == 'done') {
            this.notifier.onSuccess(event.body.message)
            this.router.navigate(["/layouts/folders/folderList/subFolder/" + this.folderId]);
          }
        },
        (error: HttpErrorResponse) => {
          console.log(error);
          this.notifier.onError(error.message)
        },
        () => {
        })
    }

  }

  private resportProgress(httpEvent: HttpEvent<string[] | Blob | any>): void {
    switch(httpEvent.type) {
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
/*  Submit(data:any) {
    if(this.folderId != "null"){
      data.folder = this.folderId;
    }else{
      data.folder = null;
    }
    this.documentService.updateDocument(this.document.documentId,data).subscribe((res:any)=>{
      if(res.status == 200){
        this.router.navigate(["/layouts/folders/folderList/subFolder/" + this.folderId]);
      }
    })

  }*/
}
