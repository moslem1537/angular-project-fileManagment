import { Component, OnInit } from '@angular/core';
import {FolderService} from "../../../services/folder.service";
import {DocumentService} from "../../../services/document.service";
import {AuthService} from "../../../services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-folder-archive-list',
  templateUrl: './folder-archive-list.component.html',
  styleUrls: ['./folder-archive-list.component.css']
})
export class FolderArchiveListComponent implements OnInit {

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
  roleUser : any;
  combinedList : any[] = [];
  page : number = 0;
  pages :Array<number>;


  constructor(private router : Router, private authService : AuthService ,private folderService : FolderService,private documentService : DocumentService) { }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.getAllFoldersAndDocuments();
  }

  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    this.getAllFoldersAndDocuments();
  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      this.getAllFoldersAndDocuments();
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      this.getAllFoldersAndDocuments();
    }
  }

  getAllFoldersAndDocuments(){
    if(this.roleUser == "SuperAdmin"){
      this.folderService.retrieveArchivedRootFoldersAndDocuments(this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        console.log("this.combinedList SuperAdmin",this.combinedList)
      })
    }
    if(this.roleUser == "Admin"){
      this.folderService.retrieveArchivedRootFoldersAndDocumentsByProjectId(this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        console.log("this.combinedList Admin",this.combinedList)
      })
    }
  }

  getFolder(f: any,deleteOrArchived :string ) {
    this.folder = f;
    this.folderName = f.name;
    this.deleteOrUnarchived =deleteOrArchived;
  }

  deleteFolder() {
    this.folderService.deleteFolder(this.folder.folderId).subscribe((res:any)=>{
      this.ngOnInit()
    })
  }

  UnarchiveFolder() {
    this.folderService.unarchiveFolder(this.folder.folderId).subscribe((res:any)=>{
      this.ngOnInit()
    })
  }

  UnarchiveDocument() {
    this.documentService.unarchiveDocument(this.document.documentId).subscribe((res:any)=>{
      this.ngOnInit()
    })
  }

  deleteDocument() {
    this.documentService.deleteDocument(this.document.documentId).subscribe((res:any)=>{
      this.ngOnInit()
    })
  }

  getDocument(d: any, deleteOrUnarchived: string) {
    this.document = d;
    this.documentName = d.title;
    this.deleteOrUnarchived =deleteOrUnarchived;
  }

  search(searchTerm: string) {
    this.router.navigate(['/layouts/search',"true",searchTerm]);
  }


}
