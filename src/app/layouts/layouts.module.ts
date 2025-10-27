import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LayoutsRoutingModule } from './layouts-routing.module';
import { LayoutsComponent } from './layouts.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SettingsComponent } from './userManagement/settings/settings.component';
import { EditProfileComponent } from './userManagement/edit-profile/edit-profile.component';
import { ChangePasswordComponent } from './userManagement/change-password/change-password.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { UsersListComponent } from './userManagement/users-list/users-list.component';
import { FormAddUserComponent } from './userManagement/form-add-user/form-add-user.component';
import { FormEditUserComponent } from './userManagement/form-edit-user/form-edit-user.component';
import { FolderListComponent } from './folderManagement/folder-list/folder-list.component';
import { SubFolderListComponent } from './folderManagement/sub-folder-list/sub-folder-list.component';
import { FormAddFolderComponent } from './folderManagement/form-add-folder/form-add-folder.component';
import { FormEditFolderComponent } from './folderManagement/form-edit-folder/form-edit-folder.component';
import { FolderArchiveListComponent } from './folderManagement/folder-archive-list/folder-archive-list.component';
import { SubFolderArchiveListComponent } from './folderManagement/sub-folder-archive-list/sub-folder-archive-list.component';
import { FormAddDocumentComponent } from './folderManagement/form-add-document/form-add-document.component';
import { RetrieveDocumentComponent } from './folderManagement/retrieve-document/retrieve-document.component';
import { FormEditDocumentComponent } from './folderManagement/form-edit-document/form-edit-document.component';
import {FooterComponent} from "../shared/components/footer/footer.component";
import {NavbarComponent} from "../shared/components/navbar/navbar.component";
import {PageHeaderComponent} from "../shared/components/page-header/page-header.component";
import {SidebarComponent} from "../shared/components/sidebar/sidebar.component";
import { SearchFoldersAndDocumentsComponent } from './folderManagement/search-folders-and-documents/search-folders-and-documents.component';
import {NgxPaginationModule} from "ngx-pagination";
import {NotifierModule} from "angular-notifier";
import {DateFromNowPipe} from "../shared/Pipe/DateFromNowPipe";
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
import {AdminClaimListComponent} from "./claimManagement/admin-claim-list/admin-claim-list.component";
import {ClaimListComponent} from "./claimManagement/claim-list/claim-list.component";
import {RetrieveClaimComponent} from "./claimManagement/retrieve-claim/retrieve-claim.component";
import {FormAddClaimComponent} from "./claimManagement/form-add-claim/form-add-claim.component";
import {SearchProjectComponent} from "./projectManagement/search-project/search-project.component";
import {EditProjectComponent} from "./projectManagement/edit-project/edit-project.component";
import {RetrieveProjectComponent} from "./projectManagement/retrieve-project/retrieve-project.component";



@NgModule({
  declarations: [
    LayoutsComponent,
    DashboardComponent,
    SettingsComponent,
    EditProfileComponent,
    ChangePasswordComponent,
    UsersListComponent,
    FormAddUserComponent,
    FormEditUserComponent,
    FolderListComponent,
    SubFolderListComponent,
    FormAddFolderComponent,
    FormEditFolderComponent,
    FolderArchiveListComponent,
    SubFolderArchiveListComponent,
    FormAddDocumentComponent,
    RetrieveDocumentComponent,
    FormEditDocumentComponent,
    FooterComponent,
    NavbarComponent,
    PageHeaderComponent,
    SidebarComponent,
    SearchFoldersAndDocumentsComponent,
    DateFromNowPipe,
    NotificationListComponent,
    FormAddTechnicalUserComponent,
    TechnicalUserListComponent,
    ProjectListComponent,
    AssignProjetToAdminComponent,
    FormAddProjectComponent,
    AdminClaimListComponent,
    ClaimListComponent,
    RetrieveClaimComponent,
    FormAddClaimComponent,
    SearchProjectComponent,
    EditProjectComponent,
    RetrieveProjectComponent
  ],
    imports: [
        CommonModule,
        LayoutsRoutingModule,
        FormsModule,
        NgxPaginationModule,
        NotifierModule,
        ReactiveFormsModule
    ],
})
export class LayoutsModule { }
