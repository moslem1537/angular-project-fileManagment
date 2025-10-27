import { Injectable } from '@angular/core';
import {NotifierService} from "angular-notifier";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
private readonly  notifier : NotifierService;
  //private readonly baseUrl:string=environment.url+"notification/"
  private readonly baseUrl:string="http://localhost:8087/api/notification/"
  constructor(private notifierService :NotifierService,private httpClient : HttpClient, private authService : AuthService) {
    this.notifier = notifierService;
  }

  public retrieveNotificationByUser(userId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}retrieveNotificationByUser/${userId}`, { headers });

  }
  public getUserNotificationByUser(userId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getUserNotificationByUser/${userId}`, { headers });

  }
  public getFirstUserNotificationsSeenByUser(userId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getFirstUserNotificationsSeenByUser/${userId}`, { headers });

  }
  public getFirstTwoUserNotificationsNotSeenByUser(userId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.get(`${this.baseUrl}getFirstTwoUserNotificationsNotSeenByUser/${userId}`, { headers });

  }

  public updateUserNotificationToAllSeenByUser(userId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateUserNotificationToAllSeenByUser/${userId}`,null, { headers });

  }

  public updateNotificationViewed(userId : any, notificationId : any){
    const tokenUser = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${tokenUser}`);
    return this.httpClient.put(`${this.baseUrl}updateNotificationViewed/${userId}/${notificationId}`,null, { headers });

  }



  onDefault(message: string): void {
    this.notifier.notify(Type.DEFAULT, message);
  }
  onSuccess(message: string): void {
    this.notifier.notify('success', message);
  }
  onInfo(message: string): void {
    this.notifier.notify(Type.INFO, message);
  }
  onWarning(message: string): void {
    this.notifier.notify(Type.WARNING, message);
  }
  onError(message: string): void {
    this.notifier.notify(Type.ERROR, message);
  }

}
enum Type {DEFAULT= 'default',INFO = 'info', SUCCESS ='success', WARNING = 'warning', ERROR= 'error'}
