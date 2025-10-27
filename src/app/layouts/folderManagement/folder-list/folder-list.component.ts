import { Component, OnInit } from '@angular/core';
import {FolderService} from "../../../services/folder.service";
import {DocumentService} from "../../../services/document.service";
import {Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";
import {AuthService} from "../../../services/auth.service";

@Component({
  selector: 'app-folder-list',
  templateUrl: './folder-list.component.html',
  styleUrls: ['./folder-list.component.css']
})
export class FolderListComponent implements OnInit {
  combinedList : any[] = [];
  folderList : any[];
  documentList : any[];
  folder : any;
  folderName : string ="";
  deleteOrArchived : string ="";
  documentName : string ="";
  document : any;
  headerTitle : string = "Folder List: Organize and Access Your Files Efficiently !";
  descriptionHeader : string = "Welcome to the folder list page.\n Here, you can view all the folders available in your account. \n Click on a folder to access its contents or create a new folder to store additional files.\nWith this comprehensive list of folders, you'll be able to quickly and easily find the files you need.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";
  roleUser : any;
  page : number = 0;
  pages :Array<number>;
  showNoItems : boolean = false;

  filter : boolean = false;
  sortCriteria : number ;

  constructor(private authService : AuthService ,private folderService : FolderService, private documentService : DocumentService,private router: Router, private notifier: NotificationService) { }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.getAllFoldersAndDocuments();
  }

  selectedCriteria(event :any){
    this.showNoItems =false;
    this.filter = true;
    this.page = 0 ;
    this.sortCriteria = event.target.value ;
    this.getFilteredDocuments();
    console.log("event",event.target.value);
  }
  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    if(this.filter){
      this.getFilteredDocuments();
    }else{
      this.getAllFoldersAndDocuments();
    }  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      if(this.filter){
        this.getFilteredDocuments();
      }else{
        this.getAllFoldersAndDocuments();
      }
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      if(this.filter){
        this.getFilteredDocuments();
      }else{
        this.getAllFoldersAndDocuments();
      }    }
  }

  getAllFoldersAndDocuments(){
    if(this.roleUser == "SuperAdmin"){
      this.folderService.retrieveActiveRootFoldersAndDocuments(this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        console.log("this.combinedList",res.content);
        if(this.combinedList.length == 0){
          this.showNoItems =true;
        }
      })
    }
    if(this.roleUser == "Admin"){
      this.folderService.retrieveActiveRootFoldersAndDocumentsByProjectId(this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        if(this.combinedList.length == 0){
          this.showNoItems =true;
        }
      })
    }
  }

  getFilteredDocuments(){
    if(this.roleUser == "SuperAdmin"){
      this.documentService.filteredDocuments(this.sortCriteria,this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        if(this.combinedList.length == 0){
          this.showNoItems =true;
        }
      })
    }
    if(this.roleUser == "Admin"){
      this.documentService.filteredDocumentsByProject(this.sortCriteria,this.page).subscribe((res:any)=>{
        this.combinedList = res.content;
        this.pages =new Array(res.totalPages);
        if(this.combinedList.length == 0){
          this.showNoItems =true;
        }
      })
    }
  }


  getFolder(f: any,deleteOrArchived :string ) {
      this.folder = f;
      this.folderName = f.name;
      this.deleteOrArchived =deleteOrArchived;
  }

  deleteFolder() {
    this.folderService.deleteFolder(this.folder.folderId).subscribe((res:any)=>{
      this.notifier.onSuccess(res.message)
      this.ngOnInit()
    })
  }

  archiveFolder() {
    this.folderService.archiveFolder(this.folder.folderId).subscribe((res:any)=>{
      this.notifier.onSuccess(res.message)
      this.ngOnInit()
    })
  }

  deleteDocument() {
    this.documentService.deleteDocument(this.document.documentId).subscribe((res:any)=>{
      this.notifier.onSuccess(res.message)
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
      this.notifier.onSuccess(res.message)
      this.ngOnInit()
    })
  }

  search(searchTerm: string) {
    this.router.navigate(['/layouts/search',"false",searchTerm]);
  }
}
