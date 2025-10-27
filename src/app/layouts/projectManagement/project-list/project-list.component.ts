import { Component, OnInit } from '@angular/core';
import {User} from "../../../Models/user";
import {AuthService} from "../../../services/auth.service";
import {ProjectService} from "../../../services/project.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {

  projectList : any[] = [];
  headerTitle : string = "Project List: View and Manage Your projects!";
  descriptionHeader : string = "Welcome to the \"Project List\" page.\n" +
    "Here, you can view all the projects associated with your account.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-4.png";
  page : number = 0;
  pages :Array<number>;

  showNoItems : boolean = false;
  constructor(private authService : AuthService,private projectService : ProjectService, private router : Router) { }

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects(){
    this.projectService.retrieveAllProjectWithPagination(this.page).subscribe((res:any)=>{
      this.projectList = res.content;
      this.pages =new Array(res.totalPages);
      console.log("this.projectList",this.projectList);
      if(this.projectList.length == 0){
        this.showNoItems =true;
      }
    })
  }

  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    this.getProjects();
  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      this.getProjects();
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      this.getProjects();
    }
  }

  search(searchWord: string) {
    this.router.navigate(['/layouts/searchProject',searchWord]);
  }
  /*getUser(u: User) {
    this.user = u;
    this.firstName = u.firstName;
    this.lastName = u.lastName;
  }

  deleteUser() {
    this.authService.deleteUser(this.user.email).subscribe((res)=>{
      this.ngOnInit()
    })
  }*/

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
