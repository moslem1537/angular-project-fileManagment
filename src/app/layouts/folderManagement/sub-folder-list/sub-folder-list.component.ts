import { Component, OnInit } from '@angular/core';
import {FolderService} from "../../../services/folder.service";
import {ActivatedRoute, Router} from "@angular/router";
import {DocumentService} from "../../../services/document.service";
import { zip } from 'lodash';
import {AuthService} from "../../../services/auth.service";

@Component({
  selector: 'app-sub-folder-list',
  templateUrl: './sub-folder-list.component.html',
  styleUrls: ['./sub-folder-list.component.css']
})
export class SubFolderListComponent implements OnInit {
  folderId : any;
  folderList : any[] ;
  documentList : any[];
  combinedList : any[] = [];
  folder : any;
  folderName : string ="";
  documentName : string ="";
  deleteOrArchived : string ="";
  document : any;
  headerTitle : string = "Folder List: Organize and Access Your Files Efficiently !";
  descriptionHeader : string = "Welcome to the folder list page.\nHere, you can view all the folders available in your account. \n Click on a folder to access its contents or create a new folder to store additional files. \nWith this comprehensive list of folders, you'll be able to quickly and easily find the files you need. ";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";

  roleUser : any;
  page : number = 0;
  pages :Array<number>;

  //showNoItems : boolean = false;

  constructor(private authService : AuthService ,private folderService : FolderService,private documentService : DocumentService,private activated:ActivatedRoute,private router :Router) { }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) => {
      this.folderId = params.get('id');
      this.getFolderContent();
    })
  }

  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    this.getFolderContent();
  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      this.getFolderContent();
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      this.getFolderContent();
    }
  }

  getFolderContent(){
    if(this.roleUser == "SuperAdmin"){
      this.folderService.RetrieveFolder2(this.folderId,this.page).subscribe(
        (res:any) => {
          this.combinedList = res.content;
          this.pages =new Array(res.totalPages);
        }
      )
    }
    if(this.roleUser == "Admin"){
      this.folderService.retrieveFolderByProjectId(this.folderId,this.page).subscribe(
        (res:any) => {
          this.combinedList = res.content;
          this.pages =new Array(res.totalPages);
        }
      )
    }
  }

  getFolder(f: any,deleteOrArchived :string) {
    this.folder = f;
    this.folderName = f.name;
    this.deleteOrArchived =deleteOrArchived;

    console.log("this.combinedList2",this.combinedList)
  }

  deleteFolder() {
    this.folderService.deleteFolder(this.folder.folderId).subscribe((res:any)=>{
      this.combinedList.splice(0, this.combinedList.length);
      this.ngOnInit()
    })
  }
  archiveFolder() {
    this.folderService.archiveFolder(this.folder.folderId).subscribe((res:any)=>{
      this.combinedList.splice(0, this.combinedList.length);
      this.ngOnInit()
    })
  }

  deleteDocument() {
    this.documentService.deleteDocument(this.document.documentId).subscribe((res:any)=>{
      this.combinedList.splice(0, this.combinedList.length);
      this.ngOnInit()
    })
  }

  getDocument(d: any, deleteOrArchived: string) {
    this.document = d;
    this.documentName = d.title;
    this.deleteOrArchived =deleteOrArchived;
  }

  archiveDocument() {
    this.documentService.archiveDocument(this.document.documentId).subscribe((res:any)=>{
      this.combinedList.splice(0, this.combinedList.length);
      this.ngOnInit()
    })
  }

  search(searchTerm: string) {
    this.router.navigate(['/layouts/search',"false",searchTerm]);
  }

  goBack() {
    this.folderService.retrieveParentFolderId(this.folderId).subscribe((res :any)=>{
      if(res != null ){
        this.router.navigate(['/layouts/folders/folderList/subFolder',res])
      }else {
        this.router.navigate(['/layouts/folders/folderList']);
      }
    })
  }


}
