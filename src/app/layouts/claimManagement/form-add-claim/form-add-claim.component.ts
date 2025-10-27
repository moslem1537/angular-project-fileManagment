import { Component, OnInit } from '@angular/core';
import {ClaimService} from "../../../services/claim.service";
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";
import {Router} from "@angular/router";

@Component({
  selector: 'app-form-add-claim',
  templateUrl: './form-add-claim.component.html',
  styleUrls: ['./form-add-claim.component.css']
})
export class FormAddClaimComponent implements OnInit {
  user:User;
  headerTitle : string = "Effortless Claims Management: Resolve Issues with Ease!!";
  descriptionHeader : string = "Welcome to our Claims Management page.\n Here, you can conveniently handle all your claims.\n Access a comprehensive list of your submitted claims and their statuses.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";
  constructor(private claimService : ClaimService, private authService : AuthService, private router: Router) { }

  ngOnInit(): void {
    this.user = new User()
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=> {
      this.user = res;
    });
  }

  Submit(data: any) {
    data.adminId = this.user.userId;
    console.log(data);
    this.claimService.addClaim(data).subscribe(()=>{
      this.router.navigate(['/layouts/claim/adminClaimList']);
    })
  }
}
