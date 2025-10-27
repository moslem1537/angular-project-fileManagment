import { Component, OnInit } from '@angular/core';
import {ProjectService} from "../../../services/project.service";
import {Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-form-add-project',
  templateUrl: './form-add-project.component.html',
  styleUrls: ['./form-add-project.component.css']
})
export class FormAddProjectComponent implements OnInit {
  headerTitle : string = "Add a New Project: Organize Your Files with Ease !";
  descriptionHeader : string = "Use this form to add a new project to the system.\n Fill in the required fields and click \"Submit\" to save the project information.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-2.png";
  constructor(private projectService : ProjectService, private router :Router,private notifier : NotificationService) { }

  ngOnInit(): void {
  }
  Submit(data: any) {
    console.log(data);
    this.projectService.addProject(data).subscribe((res:any)=>{
        this.notifier.onSuccess(res.message);
        this.router.navigate(["/layouts/project/projectList"])
    })

  }

}
