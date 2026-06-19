import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminIndex } from './admin-index/admin-index';

const routes: Routes = [
  {
    path : "", 
    component : AdminIndex,
    children : [
      {
        path : "cohort",
        loadChildren : ()=> import('./cohort/cohort-module').then(c => c.CohortModule)
      },
      {
        path : "course-management",
        loadChildren : ()=> import('./course-management/course-management-module').then(c => c.CourseManagementModule)
      },
      {
        path : "user-management",
        loadChildren : ()=> import('./user-management/user-management-module').then(c => c.UserManagementModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
