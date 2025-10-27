import {Component, OnInit} from '@angular/core';
import {DocumentService} from "../../../services/document.service";
import {FolderService} from "../../../services/folder.service";
import {ActivatedRoute} from "@angular/router";
import {AuthService} from "../../../services/auth.service";

@Component({
  selector: 'app-search-folders-and-documents',
  templateUrl: './search-folders-and-documents.component.html',
  styleUrls: ['./search-folders-and-documents.component.css']
})
export class SearchFoldersAndDocumentsComponent implements OnInit {
  words: string = "";
  archived: string = "";
  folderList: any[];
  documentList: any[];
  folder: any;
  folderName: string = "";
  deleteOrArchived: string = "";
  documentName: string = "";
  document: any;
  headerTitle: string = "Search results ";
  descriptionHeader: string = "";
  imageUrl: string = "./assets/img/icons/spot-illustrations/corner-3.png";
  noItem: boolean = false;

  roleUser: any;
  combinedList: any[] = []
  page: number = 0;
  pages: Array<number>;

  constructor(private authService: AuthService, private documentService: DocumentService, private folderService: FolderService, private activated: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) => {
      this.words = params.get('words');
      this.archived = params.get('archived');
      this.searchResult();
    })


  }

  searchResult() {
    if (this.roleUser == "SuperAdmin") {
      if (this.archived == "false") {
        this.documentService.searchDocumentsAndFolders(this.words, this.page).subscribe((res: any) => {
          this.combinedList = res.content;
          this.pages = new Array(res.totalPages);
        })
      } else {
        this.documentService.searchArchivedDocumentsAndFolders(this.words, this.page).subscribe((res: any) => {
          this.combinedList = res.content;
          this.pages = new Array(res.totalPages);
        })
      }
    }
    if (this.roleUser == "Admin") {
      if (this.archived == "false") {
        this.documentService.searchDocumentsAndFoldersByProjectId(this.words, this.page).subscribe((res: any) => {
          this.combinedList = res.content;
          this.pages = new Array(res.totalPages);
        })
      } else {
        this.documentService.searchArchivedDocumentsAndFoldersByProject(this.words, this.page).subscribe((res: any) => {
          this.combinedList = res.content;
          this.pages = new Array(res.totalPages);
        })
      }
    }
  }

  setPage(i: any, event: any) {
    event.preventDefault();
    this.page = i;
    this.searchResult()
  }

  setNextPage(event: any) {
    if (this.page < this.pages.length - 1) {
      event.preventDefault();
      this.page = this.page + 1;
      this.searchResult()
    }
  }

  setPreviousPage(event: any) {
    if (this.page > 0) {
      event.preventDefault();
      this.page = this.page - 1;
      this.searchResult()
    }
  }

  getFolder(f: any, deleteOrArchived: string) {
    this.folder = f;
    this.folderName = f.name;
    this.deleteOrArchived = deleteOrArchived;
  }

  deleteFolder() {
    this.folderService.deleteFolder(this.folder.folderId).subscribe((res: any) => {
      this.ngOnInit()
    })
  }

  archiveFolder() {
    this.folderService.archiveFolder(this.folder.folderId).subscribe((res: any) => {
      this.ngOnInit()
    })
  }

  deleteDocument() {
    this.documentService.deleteDocument(this.document.documentId).subscribe((res: any) => {
      this.searchResult();
    })
  }

  getDocument(d: any, deleteOrArchived: string) {
    this.document = d;
    this.documentName = d.title;
    this.deleteOrArchived = deleteOrArchived;
  }

  archiveDocument() {
    this.documentService.archiveDocument(this.document.documentId).subscribe((res: any) => {
      this.searchResult();
    })
  }

}
