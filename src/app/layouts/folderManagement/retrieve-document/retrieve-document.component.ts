import { Component, OnInit } from '@angular/core';
import {DocumentService} from "../../../services/document.service";
import {ActivatedRoute} from "@angular/router";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";
import {NotificationService} from "../../../services/notification.service";
import {AuthService} from "../../../services/auth.service";
import {ProjectService} from "../../../services/project.service";


@Component({
  selector: 'app-retrieve-document',
  templateUrl: './retrieve-document.component.html',
  styleUrls: ['./retrieve-document.component.css']
})
export class RetrieveDocumentComponent implements OnInit {
  documentId : any;
  document : any;
  file : any;
  fileUrl :any;
  fileUrl3:any;
  fileUrl2 :SafeResourceUrl;

  headerTitle : string = "Document Library - Access and View Our Documents!";
  descriptionHeader : string = "Welcome to our document library!";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-4.png";

  ListFileUrl : any[] =[];
  ListVersion : any[] =[];

  version :any;
  documentVersionName ="";
  roleUser : any;
  constructor(private authService :AuthService, private projectService : ProjectService, private documentService : DocumentService,private activated:ActivatedRoute, private sanitizer: DomSanitizer, private notifier: NotificationService) {

  }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) =>   {
      this.documentId = params.get('id');
      this.documentService.retrieveDocument(this.documentId).subscribe(
        (data:any) => {
          this.document = data.body;
          console.log("this.document",this.document);
          this.ListVersion = this.document.versions;
          this.documentService.retrieveFile(this.document.fileName).subscribe(blob=>{
            if(this.document.format === "Video"){
              this.fileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.getBlobUrl(blob));
            }else{
              this.fileUrl = this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob));
            }
            /*this.fileUrl2 = this.sanitizer.bypassSecurityTrustResourceUrl(this.fileUrl)
            console.log("this.fileUrl",this.fileUrl)
            console.log("this.fileUrl2",this.fileUrl2)*/
            // this.fileUrl2 = this.fileUrl.changingThisBreaksApplicationSecurity;

          });
          if(this.document.format === "PDF"){
            for(let i= 0 ; i<this.document.documentPDF.images.length; i++){
              this.documentService.retrieveExtractedImages(this.document.documentPDF.images[i]).subscribe(blob=>{
                this.ListFileUrl.push(this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob)))
              })
            }

          }
          if(this.document.format === "Word"){
            for(let i= 0 ; i<this.document.documentWord.images.length; i++){
              this.documentService.retrieveExtractedImages(this.document.documentWord.images[i]).subscribe(blob=>{
                this.ListFileUrl.push(this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob)))
              })
            }
          }
          if(this.document.format === "PowerPoint"){
            for(let i= 0 ; i<this.document.documentPPT.images.length; i++){
              this.documentService.retrieveExtractedImages(this.document.documentPPT.images[i]).subscribe(blob=>{
                this.ListFileUrl.push(this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob)))
              })
            }
          }
          ///////////////////////////
          console.log("this.ListVersion",this.ListVersion)
          this.ListVersion.forEach(version => {
            this.documentService.retrieveFile(version.fileName).subscribe(blob => {
              version.fileUrl = this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob));
            })
          })
          console.log("this.ListVersion2",this.ListVersion)
          /////////////////////////////
          console.log("this.ListFileUrl",this.ListFileUrl);
        }
      )
    })
  }

  private getBlobUrl(blob: Blob): string {
    const videoBlob = new Blob([blob], { type: 'video/mp4' });
    return URL.createObjectURL(videoBlob);
  }

  /////////////////////////////
  private createSafeUrl(url: string): string {
    return this.sanitizeUrl(this.sanitizeBypassSecurityTrustResourceUrl(url));
  }

  private sanitizeUrl(url: string): string {
    return url.replace(/^unsafe:/, '');
  }

  private sanitizeBypassSecurityTrustResourceUrl(url: string): string {
    return `unsafe:${url}`;
  }
  ////////////////////////////////

  showContent(document: any) : boolean {
    if(document.format =='PDF' && document.documentPDF != null && document.documentPDF.content.length>0){
      return true;
    }else if(document.format =='Word' && document.documentWord != null && document.documentWord.content.length>0){
      return true;
    }else if(document.format =='PowerPoint' && document.documentPPT != null && document.documentPPT.content.length>0){
      return true;
    }else if(document.format =='Text' && document.documentTxt != null && document.documentTxt.content.length>0){
      return true;
    }else if(document.format =='Excel' && document.documentExcel != null && document.documentExcel.content.length>0){
      return true;
    }else{
      return false;
    }

  }

  showMostFrequentWords(document: any) : boolean {
    if(document.format =='PDF' && document.documentPDF && document.documentPDF.mostFrequentWords.length>0){
      return true;
    }else if(document.format =='Word' && document.documentWord  && document.documentWord.mostFrequentWords.length>0){
      return true;
    }else if(document.format =='PowerPoint' && document.documentPPT  && document.documentPPT.mostFrequentWords.length>0){
      return true;
    }else if(document.format =='Text' && document.documentTxt  && document.documentTxt.mostFrequentWords.length>0){
      return true;
    }else if(document.format =='Excel' && document.documentExcel  && document.documentExcel.mostFrequentWords.length>0){
      return true;
    }else{
      return false;
    }
  }

  dataProcessing(document: any) {
      return (this.ListFileUrl && this.ListFileUrl.length > 0) || (this.ListVersion && this.ListVersion.length > 0) ||
        this.showMostFrequentWords(document) || this.showContent(document);
  }

  getVersion(v: any) {
    this.version = v;
    this.documentVersionName = v.documentName;
  }
  restoreDocumentVersion(){
    if(this.roleUser == "SuperAdmin") {
      this.documentService.restoreDocumentVersion(this.version.versionId, this.documentId).subscribe((res: any) => {
        if (res.status == 200) {
          this.notifier.onSuccess(res.message);
          this.ngOnInit();
        } else {
          this.notifier.onError(res.message);
        }
      })
    }
    if(this.roleUser == "Admin"){
      this.projectService.restoreDocumentVersionByProjectForAdmin(this.version.versionId, this.documentId).subscribe((res: any) => {
        if (res.status == 200) {
          this.notifier.onSuccess(res.message);
          this.ngOnInit();
        } else {
          this.notifier.onError(res.message);
        }
      })
    }
  }

  /*download() {
    this.notifier.onDefault("download...")
    location.assign(this.fileUrl);
  }*/

}
