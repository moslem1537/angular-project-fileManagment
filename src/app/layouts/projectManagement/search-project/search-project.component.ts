import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ProjectService} from "../../../services/project.service";

@Component({
  selector: 'app-search-project',
  templateUrl: './search-project.component.html',
  styleUrls: ['./search-project.component.css']
})
export class SearchProjectComponent implements OnInit {
  projectList: any[] = []

  searchWord: string = "";
  page: number = 0;
  pages: Array<number>;

  headerTitle: string = "Search results ";
  descriptionHeader: string = "";
  imageUrl: string = "./assets/img/icons/spot-illustrations/corner-3.png";
  constructor(private projectService : ProjectService, private router : Router, private activated: ActivatedRoute) { }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) => {
      this.searchWord = params.get('searchWord');
      this.searchResult();
    })
  }

  searchResult() {
        this.projectService.searchProject(this.searchWord, this.page).subscribe((res: any) => {
          this.projectList = res.content;
          this.pages = new Array(res.totalPages);
        })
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

  getDetail(projectId : any) {
    console.log("projectId",projectId)
    this.router.navigate(['/layouts/project/retrieveProject', projectId]);
  }

  editProject(projectId : any) {
    console.log("projectId",projectId)
    this.router.navigate(['/layouts/project/editProject', projectId]);
  }

  deleteProject(projectId: any) {
    console.log(projectId);
  }
}
