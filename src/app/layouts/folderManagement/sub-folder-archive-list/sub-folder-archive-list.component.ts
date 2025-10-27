import { Component, OnInit } from '@angular/core';
import {FolderService} from "../../../services/folder.service";
import {ActivatedRoute, Router} from "@angular/router";
import {DocumentService} from "../../../services/document.service";
import {AuthService} from "../../../services/auth.service";

@Component({
  selector: 'app-sub-folder-archive-list',
  templateUrl: './sub-folder-archive-list.component.html',
  styleUrls: ['./sub-folder-archive-list.component.css']
})
export class SubFolderArchiveListComponent implements OnInit {
  folderId : any;
  folderList : any[];
  documentList : any[];
  folder : any;
  folderName : string ="";
  deleteOrUnarchived : string ="";
  documentName : string ="";
  document : any;

  headerTitle : string = "Archive: Find and Restore Your Old Documents and Folders!";
  descriptionHeader : string = "Welcome to the archive page.\n" +
    "Here, you can view all the folders and documents that have been archived and are no longer in use.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-1.png";
  combinedList : any[] = [];
  roleUser : any;
  page : number = 0;
  pages :Array<number>;
  constructor(private authService : AuthService, private router : Router,private folderService : FolderService,private activated:ActivatedRoute,private documentService : DocumentService) { }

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
    this.deleteOrUnarchived =deleteOrArchived;
  }

  deleteFolder() {
    this.folderService.deleteFolder(this.folder.folderId).subscribe(()=>{
      this.ngOnInit()
    })
  }

  UnArchiveFolder() {
    this.folderService.unarchiveFolder(this.folder.folderId).subscribe(()=>{
      this.ngOnInit()
    })
  }

  deleteDocument() {
    this.documentService.deleteDocument(this.document.documentId).subscribe(()=>{
      this.ngOnInit()
    })
  }

  UnArchiveDocument() {
    this.documentService.unarchiveDocument(this.document.documentId).subscribe(()=>{
      this.ngOnInit()
    })
  }

  getDocument(d: any, deleteOrUnarchived: string) {
    this.document = d;
    this.documentName = d.title;
    this.deleteOrUnarchived =deleteOrUnarchived;
  }


  goBack() {
    this.folderService.retrieveParentFolderId(this.folderId).subscribe((res :any)=>{
      if(res != null ){
        this.router.navigate(['/layouts/folders/folderArchiveList/subFolder',res])
      }else {
        this.router.navigate(['/layouts/folders/folderArchiveList']);
      }
    })
  }

  search(searchTerm: string) {
    this.router.navigate(['/layouts/search',"true",searchTerm]);
  }

}
