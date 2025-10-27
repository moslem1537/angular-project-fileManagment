import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {map, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  //private readonly baseUrl:string=environment.url+"document/"
  private readonly baseUrl:string="http://localhost:8087/api/document/"
  constructor(private httpClient : HttpClient, private authService : AuthService) { }

  public retrieveDocument(documentId:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveDocument/${documentId}`, { headers });
  }

  public retrieveActiveDocuments(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveActiveDocuments`, { headers });
  }

  public retrieveArchivedDocument(){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveArchivedDocuments`, { headers });
  }

  public retrieveFile(fileName:any):Observable<Blob>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`).set('Accept', 'application/octet-stream');
    return this.httpClient.get(`${this.baseUrl}retrieveFile/${fileName}`,
      { headers : headers,
               responseType: 'blob'
        });
  }
  public retrieveFileVideo(fileName:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`).set('Accept', 'application/octet-stream');
    return this.httpClient.get(`${this.baseUrl}retrieveFile/${fileName}`,{headers : headers});

  }


  public retrieveExtractedImages(fileName:any):Observable<Blob>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`).set('Accept', 'application/octet-stream');
    return this.httpClient.get(`${this.baseUrl}retrieveExtractedImages/${fileName}`,
      { headers : headers,
        responseType: 'blob'
      });
  }

  public addDocument(formData:FormData,folderId:any,authorId:any): Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(`${this.baseUrl}addDocuments/${folderId}/${authorId}`,formData, { headers, reportProgress :true, observe:'events'});
  }

  public addDocumentsByProject(formData:FormData,folderId:any): Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.post(`${this.baseUrl}addDocumentsByProjectForAdmin/${folderId}`,formData, { headers, reportProgress :true, observe:'events'});
  }

  public updateDocument(formData:FormData,documentId:any): Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateDocument/${documentId}`,formData, { headers, reportProgress :true, observe:'events'});
  }

  public updateDocumentByProject(formData:FormData,documentId:any): Observable<any>{
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateDocumentByProjectForAdmin/${documentId}`,formData, { headers, reportProgress :true, observe:'events'});
  }

  /*public updateDocument(documentId:any,data:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateDocument/${documentId}`,data, { headers });
  }*/

  public deleteDocument(documentId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.delete(`${this.baseUrl}deleteDocument/${documentId}`, { headers });

  }

  public archiveDocument(documentId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}archiveDocument/${documentId}`,null, { headers });

  }

  public unarchiveDocument(documentId:any) {
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}unarchiveDocument/${documentId}`,null, { headers });

  }

  private getContentType(fileName: string): string {
    const extension = fileName.split('.').pop();
    switch (extension.toLowerCase()) {
      case 'pdf':
        return 'application/pdf';
      case 'doc':
      case 'docx':
        return 'application/vnd.ms-word';
      case 'xls':
      case 'xlsx':
        return 'application/vnd.ms-excel';
      case 'ppt':
      case 'pptx':
        return 'application/vnd.ms-powerpoint';
      case 'mp4':
        return 'video/mp4';
      case 'txt':
        return 'text/plain';
      default:
        return 'application/octet-stream';
    }
  }

  /*public searchDocumentsAndFolders(word:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchDocumentsAndFolders/${word}`, { headers });
  }*/
  public searchDocumentsAndFolders(word:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchDocumentsAndFolders/${word}/${page}`, { headers });
  }
  public searchDocumentsAndFoldersByProjectId(word:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchDocumentsAndFoldersByProjectId/${word}/${page}`, { headers });
  }

  public searchArchivedDocumentsAndFolders(word:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchArchivedDocumentsAndFolders/${word}/${page}`, { headers });
  }

  public searchArchivedDocumentsAndFoldersByProject(word:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchArchivedDocumentsAndFoldersByProject/${word}/${page}`, { headers });
  }
  /*public searchDocumentsAndFoldersInFolder(folderId: any,word:any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}searchDocumentsAndFoldersInFolder/${folderId}/${word}`, { headers });
  }*/

  public filteredDocuments(sortCriteria:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}filteredDocuments/${sortCriteria}/${page}`, { headers });
  }

  public filteredDocumentsByProject(sortCriteria:any,page :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getFilteredDocumentsByProject/${sortCriteria}/${page}`, { headers });
  }

  public restoreDocumentVersion(versionId:any,documentId :any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}restoreDocumentVersion/${documentId}/${versionId}`, { headers });
  }

}
