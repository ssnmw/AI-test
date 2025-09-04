import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { LoanManagementComponent } from './loan-management/loan-management';
import { ClientManagementComponent } from './client-management/client-management';
import { ReportViewComponent } from './report-view/report-view';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'loans', component: LoanManagementComponent },
      { path: 'clients', component: ClientManagementComponent },
      { path: 'reports', component: ReportViewComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
