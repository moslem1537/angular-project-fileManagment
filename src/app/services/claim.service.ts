import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  //private readonly baseUrl:string=environment.url+"claim/"
  private readonly baseUrl:string="http://localhost:8087/api/claim/"
  constructor(private httpClient : HttpClient, private authService : AuthService) { }

  public retrieveAllClaims(page : any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveAllClaims/${page}`, {headers})
  }

  public retrieveClaimsByAdmin(adminId:any,page : any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveClaimsByAdmin/${adminId}/${page}`, { headers });
  }

  public retrieveClaim(claimId:any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveClaim/${claimId}`, { headers });
  }

  public addClaim(data:any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(this.baseUrl+"addClaim",data, { headers });
  }

  public editClaimState(claimId:any,newClaimState:any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}editClaimState/${claimId}/${newClaimState}`,null, { headers });
  }

  public filteredClaims(sortCriteria:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}filteredClaims/${sortCriteria}/${page}`, { headers });
  }

  public filteredClaimsByProject(sortCriteria:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getFilteredClaimsByProject/${sortCriteria}/${page}`, { headers });
  }
}
