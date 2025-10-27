import { Component, OnInit } from '@angular/core';
import {ClaimService} from "../../../services/claim.service";
import {ActivatedRoute, Router} from "@angular/router";
import {FormControl, Validators} from "@angular/forms";
import {AuthService} from "../../../services/auth.service";

@Component({
  selector: 'app-retrieve-claim',
  templateUrl: './retrieve-claim.component.html',
  styleUrls: ['./retrieve-claim.component.css']
})
export class RetrieveClaimComponent implements OnInit {
  claimId : any;
  claim : any;
  selected : string;

  statusList : any;
  showFormEditStatusClaim : boolean ;

  statusFormControl = new FormControl('', Validators.required);

  headerTitle : string = "Effortless Claims Management: Resolve Issues with Ease!!";
  descriptionHeader : string = "Welcome to our Claims Management page.\n Here, you can conveniently handle all your claims.\n Access a comprehensive list of your submitted claims and their statuses";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";

  roleUser : any;

  constructor(private authService : AuthService, private claimService: ClaimService, private activated:ActivatedRoute, private router : Router) { }

  ngOnInit(): void {
    this.showFormEditStatusClaim = false;
    this.roleUser = this.authService.getRole();
    this.activated.paramMap.subscribe((params) =>
    this.claimId = params.get('id'));
    this.claimService.retrieveClaim(this.claimId).subscribe((res:any)=>{
      console.log("res",res.body);
      this.claim = res.body;
      this.getStatus(this.claim.status);
    })
  }

  getStatus(status : any){
    this.statusList = [
      {name:"Pending"},
      {name:"UnderReview"},
      {name:"Resolved"}
    ]
    const currentStatus = this.statusList.indexOf(this.statusList.filter(x => x.name == status)[0]);
    this.statusList.splice(currentStatus, 1);
  }
  showFormEditStatus(){
    this.showFormEditStatusClaim = true ;
  }

  save(){
    console.log("this.selected",this.statusFormControl.value)
    console.log("this.claim",this.claimId)
    this.claimService.editClaimState(this.claimId,this.statusFormControl.value).subscribe(()=>{
      this.router.navigate(["/layouts/claim/claimList"]);
    })
  }


}
