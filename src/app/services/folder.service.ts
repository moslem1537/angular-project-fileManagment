import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../environments/environment";
import {AuthService} from "./auth.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class FolderService {
  //private readonly baseUrl:string=environment.url+"folder/"
  private readonly baseUrl:string="http://localhost:8087/api/folder/"
  constructor(private httpClient : HttpClient, private authService : AuthService) { }
  /*public retrieveActiveRootFolders(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
      return this.httpClient.get(this.baseUrl+"retrieveActiveRootFolders",{headers})
  }*/

  public retrieveActiveRootFoldersAndDocuments(page: any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveActiveRootFoldersAndDocuments/${page}`, { headers });
  }

  public retrieveActiveRootFoldersAndDocumentsByProjectId(page: any):Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveActiveRootFoldersAndDocumentsByProjectId/${page}`, { headers });
  }

  public retrieveArchivedRootFoldersAndDocuments(page: any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveArchivedRootFoldersAndDocuments/${page}`, { headers });
  }

  public retrieveArchivedRootFoldersAndDocumentsByProjectId(page: any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveArchivedRootFoldersAndDocumentsByProjectId/${page}`, { headers });
  }

  public retrieveAllActiveFolders(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(this.baseUrl+"RetrieveAllActiveFolders",{headers})
  }

  public retrieveParentFolderId(folderId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveParentFolderId/${folderId}`, { headers });
  }
  public RetrieveFolder(folderId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}RetrieveFolder/${folderId}`, { headers });
  }

  public getValidMoveFolders(folderId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getValidMoveFolders/${folderId}`, { headers });
  }
  public RetrieveFolder2(folderId:any,page:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}RetrieveFolder2/${folderId}/${page}`, { headers });
  }

  public retrieveFolderByProjectId(folderId:any,page:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveFolderByProjectId/${folderId}/${page}`, { headers });
  }

  public addFolder(data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(this.baseUrl+"addFolder",data, { headers });
  }

  public addFolderByProject(data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(this.baseUrl+"addFolderForAdmin",data, { headers });
  }

  public updateFolder(folderId:any,data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateFolder/${folderId}`,data, { headers });
  }

  public deleteFolder(folderId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.delete(`${this.baseUrl}deleteFolder/${folderId}`, { headers });

  }

  public archiveFolder(folderId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}archiveFolder/${folderId}`,null, { headers });

  }

  public unarchiveFolder(folderId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}unarchiveFolder/${folderId}`,null, { headers });

  }



}
