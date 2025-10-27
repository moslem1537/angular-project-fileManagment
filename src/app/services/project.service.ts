import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  //private readonly baseUrl:string=environment.url+"project/"
  private readonly baseUrl:string="http://localhost:8087/api/project/"
  constructor(private httpClient : HttpClient, private authService : AuthService) { }

  public retrieveProject(projectId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveProject/${projectId}`, { headers });
  }
  public retrieveAllProject(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(this.baseUrl+"retrieveAllProject",{headers})
  }

  public retrieveAllProjectWithPagination(page:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveAllProjectWithPagination/${page}`, { headers });
  }

  public retrieveAllActiveFoldersByProjectForAdmin(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(this.baseUrl+"retrieveAllActiveFoldersByProjectForAdmin",{headers})
  }

  public addProject(data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(this.baseUrl+"addProject",data, { headers });
  }

  public retrieveDocumentStatByProject(projectId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveDocumentStatByProject/${projectId}`, { headers });
  }

  public retrieveDocumentStat(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveDocumentStatByFormat`, { headers });
  }

  public retrieveUserStatByProject(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveUserStatByProject`, { headers });
  }

  public retrieveLast5DocumentsByProject(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}last5DocumentsByProject`, { headers });
  }

  public retrieveLast5Documents(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}last5Documents`, { headers });
  }

  public retrieveNumberProject(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveNumberOfProject`, { headers });
  }

  public retrieveProjectNameByAdmin(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveProjectNameByAdmin`, { headers });
  }

  public retrieveProjectIdByAdmin(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveProjectIdByAdmin`, { headers });
  }

  public retrieveNumberDocumentsByProject(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveNumberDocumentsByProject`, { headers });
  }
  public searchProject(searchWord:any, page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchProject/${searchWord}/${page}`, { headers });
  }

  public editProject(projectId:any, name :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(`${this.baseUrl}editProject/${projectId}/${name}`, null,{ headers });
  }

  public editProjectAdmin(projectId:any, userId :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(`${this.baseUrl}editProjectAdmin/${projectId}/${userId}`,null, { headers });
  }

  public getValidMoveFoldersByProject(folderId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getValidMoveFoldersByProject/${folderId}`, { headers });
  }

  public updateFolderByProjectForAdmin(folderId:any,data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateFolderByProjectForAdmin/${folderId}`,data, { headers });
  }

  public restoreDocumentVersionByProjectForAdmin(versionId:any,documentId :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}restoreDocumentVersionByProjectForAdmin/${documentId}/${versionId}`, { headers });
  }


}
