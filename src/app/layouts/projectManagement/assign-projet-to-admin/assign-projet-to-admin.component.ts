import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../services/auth.service";
import {Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";
import {ProjectService} from "../../../services/project.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-assign-projet-to-admin',
  templateUrl: './assign-projet-to-admin.component.html',
  styleUrls: ['./assign-projet-to-admin.component.css']
})
export class AssignProjetToAdminComponent implements OnInit {
  showSpinner: boolean = false;
  adminList : any;
  projectList : any;
  selectedAdmin: number;
  selectedProject: number;
  formGroup: FormGroup;
  headerTitle : string = "Assign Project To Admin - Manage Your Project with Ease !";
  descriptionHeader : string = "Welcome to 'Assign Project to Admin' Page!\nHere, you can optimize project distribution by assigning responsibilities to administrators with ease.";

  imageUrl : string =   "./assets/img/icons/spot-illustrations/corner-4.png";
  constructor(private authService : AuthService, private router:Router, private notifier: NotificationService, private projectService : ProjectService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.formGroup = this.fb.group({
      userId: ['', Validators.required],
      projectId: ['', Validators.required]
    });
    this.getAdmins();
    this.getProjects();
  }

  getAdmins(){
    this.authService.retrieveAllAdmins().subscribe((res:any)=>{
      this.adminList = res;
    })
  }
  getProjects(){
    this.projectService.retrieveAllProject().subscribe((res:any)=>{
      this.projectList = res;
      console.log("this.projectList",res);
    })
  }

  Submit() {
    this.showSpinner= true;
/*
    this.authService.assignAdminToProject(data.userId,data.projectId).subscribe((res:any)=>{
      if(res.status == 200){
        this.showSpinner =false;
        this.notifier.onSuccess(res.message);
        this.router.navigate(["/layouts/project/projectList"])
      }
      if(res.status == 400){
        this.showSpinner =false;
        this.notifier.onError(res.message);
      }
    })
*/


    this.authService.assignAdminToProject(this.formGroup.value.userId,this.formGroup.value.projectId).subscribe((res:any)=>{
      if(res.status == 200){
        this.showSpinner =false;
        this.notifier.onSuccess(res.message);
        this.router.navigate(["/layouts/project/projectList"])
      }
      if(res.status == 400){
        this.showSpinner =false;
        this.notifier.onError(res.message);
      }
    })

  }

}
