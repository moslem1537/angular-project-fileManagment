import { Injectable } from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from "@angular/router";
import {Observable} from "rxjs";
import {AuthService} from "./auth.service";
import {NotificationService} from "./notification.service";

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate{
  email : string;
  tokenValid : boolean;
  isMatch : boolean = false
  constructor(private authService : AuthService, private router : Router, private notifier: NotificationService) {

  }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if(this.authService.getToken() != null ) {
       this.authService.isTokenExpired(this.authService.getToken()).subscribe((res: any) => {
       this.tokenValid = this.ValidateToken(route, res);
      });
       return  this.tokenValid
    }
      if (!this.authService.isLoggedIn()) {
        this.router.navigate(['/login']);
        return false;
      }

      return false;

  }

  ValidateToken(route : any ,tokenValid : boolean):any{
    if(!tokenValid){
      const roles = route.data['roles'] as Array<string>;
      if(roles.length != 0){
        const match = this.authService.roleMatch(roles);
        if (match) {
          return true;
        } else {
          this.router.navigate(['/forbidden']);
          return false;
        }

      }
    }else {
      localStorage.removeItem("role");
      localStorage.removeItem("token");
      this.notifier.onError('Session expired !')
      this.router.navigate(['/login']);
    }
  }
}
