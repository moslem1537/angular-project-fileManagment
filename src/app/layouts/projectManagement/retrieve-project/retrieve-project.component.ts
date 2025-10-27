import {Component, OnInit} from '@angular/core';
import {FormControl, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {ProjectService} from "../../../services/project.service";
import {AuthService} from "../../../services/auth.service";
import {NotificationService} from "../../../services/notification.service";

@Component({
  selector: 'app-retrieve-project',
  templateUrl: './retrieve-project.component.html',
  styleUrls: ['./retrieve-project.component.css']
})
export class RetrieveProjectComponent implements OnInit {
  projectId: any;
  project: any;
  adminList : any;
  selected: string;
  showFormEditProjectAdmin: boolean;

  headerTitle : string = "Project List: View and Manage Your projects!";
  descriptionHeader : string = "Welcome to the \"Project List\" page.\n" +
    "Here, you can view all the projects associated with your account.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-4.png";

  adminFormControl = new FormControl('', Validators.required);

  constructor(private authService: AuthService, private projectService: ProjectService, private activated: ActivatedRoute, private router: Router, private notifier: NotificationService) {
  }

  ngOnInit(): void {
    this.showFormEditProjectAdmin = false;
    this.activated.paramMap.subscribe((params) =>
      this.projectId = params.get('id')
    );
    this.projectService.retrieveProject(this.projectId).subscribe((res: any) => {
      this.project = res;
    })
  }

  showFormEditProjectAdminForm(){
    this.getAdmins();
    this.showFormEditProjectAdmin = true ;
  }

  getAdmins(){
    this.authService.retrieveAllAdmins().subscribe((res:any)=>{
      this.adminList = res;
      const currentProjectAdmin = this.adminList.indexOf(this.adminList.filter(x => x.userId == this.project.admin.userId)[0]);
      this.adminList.splice(currentProjectAdmin, 1);
    })
  }

  save(){
    this.projectService.editProjectAdmin(this.projectId,this.adminFormControl.value).subscribe((res:any)=>{
      if(res.status == 200){
        this.notifier.onSuccess(res.message);
        this.router.navigate(["/layouts/project/projectList"]);
      }
      if(res.status == 400){
        this.notifier.onError(res.message);
      }
    })

   /* console.log("this.selected",this.statusFormControl.value)
    console.log("this.claim",this.claimId)
    this.claimService.editClaimState(this.claimId,this.statusFormControl.value).subscribe(()=>{
      this.router.navigate(["/layouts/claim/claimList"]);
    })*/
  }

}
