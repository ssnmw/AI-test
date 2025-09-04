import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MainRoutingModule } from './main-routing-module';
import { LayoutComponent } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { LoanManagementComponent } from './loan-management/loan-management';
import { ClientManagementComponent } from './client-management/client-management';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { LoanDialog } from './loan-dialog/loan-dialog';
import { ClientDialog } from './client-dialog/client-dialog';
import { ReportViewComponent } from './report-view/report-view';

@NgModule({
  declarations: [
    Dashboard,
    ClientManagementComponent,
    LoanManagementComponent
    
  ],
  imports: [
    CommonModule,
    MainRoutingModule,
    ReactiveFormsModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    LoanDialog,
    ClientDialog,
    LayoutComponent,
    ReportViewComponent
  ]
})
export class MainModule { }

