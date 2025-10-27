import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {ClaimService} from "../../../services/claim.service";

@Component({
  selector: 'app-claim-list',
  templateUrl: './claim-list.component.html',
  styleUrls: ['./claim-list.component.css']
})
export class ClaimListComponent implements OnInit {
  claimList : any;

  headerTitle : string = "Effortless Claims Management: Resolve Issues with Ease!!";
  descriptionHeader : string = "Welcome to our Claims Management page.\n Here, you can conveniently handle all your claims.\n Access a comprehensive list of your submitted claims and their statuses.";
  imageUrl : string ="./assets/img/icons/spot-illustrations/corner-3.png";

  page : number = 0;
  pages :Array<number>;

  showNoItems : boolean = false;
  filter : boolean = false;
  sortCriteria : number ;

  constructor(private claimService : ClaimService, private router: Router) { }

  ngOnInit(): void {
    this.getAllClaims();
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
    this.claimService.filteredClaims(this.sortCriteria,this.page).subscribe((res:any)=>{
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
    this.claimService.retrieveAllClaims(this.page).subscribe((res:any)=>{
      this.pages =new Array(res.totalPages);
      this.claimList = res.content;
      console.log(this.claimList);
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
