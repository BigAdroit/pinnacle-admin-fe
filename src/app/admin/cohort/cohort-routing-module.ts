import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CohortIndex } from './cohort-index/cohort-index';
import { CreateCohort } from './create-cohort/create-cohort';
import { CohortList } from './cohort-list/cohort-list';

const routes: Routes = [
  {
    path : "",
    component : CohortIndex,
    children : [
      {
        path : "create-cohort",
        component : CreateCohort
      },
      {
        path : "",
        component : CohortList
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CohortRoutingModule { }
