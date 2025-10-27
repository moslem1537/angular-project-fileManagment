import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-email-confirmation',
  templateUrl: './email-confirmation.component.html',
  styleUrls: ['./email-confirmation.component.css']
})
export class EmailConfirmationComponent implements OnInit {
  token: any;
  emailConfirmed : boolean = false;
  constructor(private authService: AuthService, private router:Router,private activated:ActivatedRoute) { }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((params) => {
      this.token = params.get('token');
      this.authService.emailConfirmation(this.token).subscribe((res:any)=>{
          if(res.status == 200){
            this.emailConfirmed = true;
          }
      })
    })
  }

}
