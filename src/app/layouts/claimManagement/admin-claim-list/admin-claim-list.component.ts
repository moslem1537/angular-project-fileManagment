import { Component, OnInit } from '@angular/core';
import {ClaimService} from "../../../services/claim.service";
import {Router} from "@angular/router";
import {AuthService} from "../../../services/auth.service";
import {User} from "../../../Models/user";

@Component({
  selector: 'app-admin-claim-list',
  templateUrl: './admin-claim-list.component.html',
  styleUrls: ['./admin-claim-list.component.css']
})
export class AdminClaimListComponent implements OnInit {
  claimList : any
  user:User;

  headerTitle : string = "Effortless Claims Management: Resolve Issues with Ease!!";
  descriptionHeader : string = "Welcome to our Claims Management page.\n Here, you can conveniently handle all your claims.\n Access a comprehensive list of your submitted claims and their statuses.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";

  page : number = 0;
  pages :Array<number>;

  showNoItems : boolean = false;

  filter : boolean = false;
  sortCriteria : number ;

  constructor(private claimService : ClaimService, private authService : AuthService, private router: Router) { }

  ngOnInit(): void {
    this.user = new User()
    this.authService.retrieveUserConnected(this.authService.getToken()).subscribe((res:any)=> {
      this.user = res;
      this.getAllClaims();
    });

  }

  selectedCriteria(event :any){
    this.showNoItems =false;
    this.filter = true;
    this.page = 0 ;
    this.sortCriteria = event.target.value ;
    this.getFilteredClaims();
    console.log("event",event.target.value);
  }

  getFilteredClaims(){
      this.claimService.filteredClaimsByProject(this.sortCriteria,this.page).subscribe((res:any)=>{
        this.claimList = res.content;
        this.pages =new Array(res.totalPages);
        if(this.claimList.length == 0){
          this.showNoItems =true;
        }
      })
  }

  setPage(i:any , event:any){
    event.preventDefault();
    this.page = i;
    if(this.filter){
      this.getFilteredClaims()
    }else{
      this.getAllClaims();
    }

  }
  setNextPage(event:any){
    if(this.page < this.pages.length -1){
      event.preventDefault();
      this.page = this.page +1 ;
      if(this.filter){
        this.getFilteredClaims()
      }else{
        this.getAllClaims();
      }
    }
  }

  setPreviousPage(event:any){
    if(this.page > 0){
      event.preventDefault();
      this.page = this.page -1 ;
      if(this.filter){
        this.getFilteredClaims()
      }else{
        this.getAllClaims();
      }
    }
  }

  getAllClaims(){
    this.claimService.retrieveClaimsByAdmin(this.user.userId,this.page).subscribe((res:any)=>{
      this.pages =new Array(res.totalPages);
      this.claimList = res.content;
      if(this.claimList.length == 0){
        this.showNoItems =true;
      }
    })
  }

  getDetail(claimId : any) {
    console.log("claimId",claimId)
    this.router.navigate(['/layouts/claim/retrieveClaim', claimId]);
  }

}
