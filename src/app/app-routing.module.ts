import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./Auth/login/login.component";
import {ForgetPasswordComponent} from "./Auth/forget-password/forget-password.component";
import {ResetPasswordComponent} from "./Auth/reset-password/reset-password.component";
import {NotFoundComponent} from "./shared/pages/not-found/not-found.component";
import {LogoutComponent} from "./Auth/logout/logout.component";
import {ForbiddenComponent} from "./shared/pages/forbidden/forbidden.component";
import {EmailConfirmationComponent} from "./Auth/email-confirmation/email-confirmation.component";

const routes: Routes = [
  {path: '', redirectTo: 'layouts/home',pathMatch : 'full'},
  { path: 'login',component: LoginComponent},
  { path: 'logout',component: LogoutComponent},
  { path: 'forgetPassword',component: ForgetPasswordComponent},
  { path: 'forbidden',component: ForbiddenComponent},
  { path: 'resetPassword/:email/:token',component: ResetPasswordComponent},
  { path: 'confirmEmail/:token',component: EmailConfirmationComponent},
  { path: 'layouts', loadChildren: () => import('./layouts/layouts.module').then(m => m.LayoutsModule) },
  { path: '**',component: NotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
