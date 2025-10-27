import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutsComponent } from './layouts.component';
import {DashboardComponent} from "./dashboard/dashboard.component";
import {AuthGuardService} from "../services/auth-guard.service";
import {SettingsComponent} from "./userManagement/settings/settings.component";
import {EditProfileComponent} from "./userManagement/edit-profile/edit-profile.component";
import {ChangePasswordComponent} from "./userManagement/change-password/change-password.component";
import {UsersListComponent} from "./userManagement/users-list/users-list.component";
import {FormAddUserComponent} from "./userManagement/form-add-user/form-add-user.component";
import {FormEditUserComponent} from "./userManagement/form-edit-user/form-edit-user.component";
import {FolderListComponent} from "./folderManagement/folder-list/folder-list.component";
import {SubFolderListComponent} from "./folderManagement/sub-folder-list/sub-folder-list.component";
import {FormAddFolderComponent} from "./folderManagement/form-add-folder/form-add-folder.component";
import {FormEditFolderComponent} from "./folderManagement/form-edit-folder/form-edit-folder.component";
import {FolderArchiveListComponent} from "./folderManagement/folder-archive-list/folder-archive-list.component";
import {
  SubFolderArchiveListComponent
} from "./folderManagement/sub-folder-archive-list/sub-folder-archive-list.component";
import {FormAddDocumentComponent} from "./folderManagement/form-add-document/form-add-document.component";
import {RetrieveDocumentComponent} from "./folderManagement/retrieve-document/retrieve-document.component";
import {FormEditDocumentComponent} from "./folderManagement/form-edit-document/form-edit-document.component";
import {
  SearchFoldersAndDocumentsComponent
} from "./folderManagement/search-folders-and-documents/search-folders-and-documents.component";
import {NotificationListComponent} from "./notificationManagement/notification-list/notification-list.component";
import {
  FormAddTechnicalUserComponent
} from "./userManagement/form-add-technical-user/form-add-technical-user.component";
import {TechnicalUserListComponent} from "./userManagement/technical-user-list/technical-user-list.component";
import {ProjectListComponent} from "./projectManagement/project-list/project-list.component";
import {
  AssignProjetToAdminComponent
} from "./projectManagement/assign-projet-to-admin/assign-projet-to-admin.component";
import {FormAddProjectComponent} from "./projectManagement/form-add-project/form-add-project.component";
import {ClaimListComponent} from "./claimManagement/claim-list/claim-list.component";
import {AdminClaimListComponent} from "./claimManagement/admin-claim-list/admin-claim-list.component";
import {FormAddClaimComponent} from "./claimManagement/form-add-claim/form-add-claim.component";
import {RetrieveClaimComponent} from "./claimManagement/retrieve-claim/retrieve-claim.component";
import {SearchProjectComponent} from "./projectManagement/search-project/search-project.component";
import {RetrieveProjectComponent} from "./projectManagement/retrieve-project/retrieve-project.component";
import {EditProjectComponent} from "./projectManagement/edit-project/edit-project.component";

const routes: Routes = [{ path: '', component: LayoutsComponent ,children :[
      { path :'home', component: DashboardComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'settings', component: SettingsComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'settings/editProfile', component: EditProfileComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'settings/changePassword', component: ChangePasswordComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'users/usersList', component: UsersListComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'users/technicalUserList', component: TechnicalUserListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'users/addUser', component: FormAddUserComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'users/addTechnicalUser', component: FormAddTechnicalUserComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'users/editUser/:email', component: FormEditUserComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'folders/folderList', component: FolderListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/folderList/subFolder/:id', component: SubFolderListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/addFolder/:id', component: FormAddFolderComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/editFolder/:id/:idParent', component: FormEditFolderComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/folderArchiveList', component: FolderArchiveListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/folderArchiveList/subFolder/:id', component: SubFolderArchiveListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/addDocument/:id', component: FormAddDocumentComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/retrieveDocument/:id', component: RetrieveDocumentComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'folders/editDocument/:activeOrArchive/:idFolder/:idDocument', component: FormEditDocumentComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'search/:archived/:words', component: SearchFoldersAndDocumentsComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'notificationList', component: NotificationListComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'project/retrieveProject/:id', component: RetrieveProjectComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'project/editProject/:id', component: EditProjectComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'project/projectList', component: ProjectListComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'project/addProject', component: FormAddProjectComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'project/assignProjectToAdmin', component: AssignProjetToAdminComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'claim/addClaim', component: FormAddClaimComponent, canActivate:[AuthGuardService], data:{roles:["Admin"]} },
      { path :'claim/retrieveClaim/:id', component: RetrieveClaimComponent, canActivate:[AuthGuardService], data:{roles:["Admin","SuperAdmin"]} },
      { path :'claim/claimList', component: ClaimListComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },
      { path :'claim/adminClaimList', component: AdminClaimListComponent, canActivate:[AuthGuardService], data:{roles:["Admin"]} },
      { path :'searchProject/:searchWord', component: SearchProjectComponent, canActivate:[AuthGuardService], data:{roles:["SuperAdmin"]} },



  ]},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutsRoutingModule { }
