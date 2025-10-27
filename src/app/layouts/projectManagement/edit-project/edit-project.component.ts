import {Component, OnInit} from '@angular/core';
import {ProjectService} from "../../../services/project.service";
import {ActivatedRoute, Router} from "@angular/router";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-edit-project',
  templateUrl: './edit-project.component.html',
  styleUrls: ['./edit-project.component.css']
})
export class EditProjectComponent implements OnInit {

  headerTitle: string = "Edit Project: Edit An Existing Project with Ease!";
  descriptionHeader: string = "Use this form to modify an existing project.\n Complete the necessary fields and click \"Submit\" to preserve the updated project information.";
  imageUrl: string = "./assets/img/icons/spot-illustrations/corner-2.png";
  projectId: any;
  project: any;

  constructor(private projectService: ProjectService, private activated: ActivatedRoute, private router: Router, private notifier: NotificationService) {
  }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) =>
      this.projectId = params.get('id')
    );
    this.projectService.retrieveProject(this.projectId).subscribe((res: any) => {
      this.project = res;
    })
  }

  Submit(data: any) {
    this.projectService.editProject(this.projectId, data.name).subscribe((res: any) => {
      this.notifier.onSuccess(res.message);
      this.router.navigate(["/layouts/project/projectList"])
    })

  }
}
