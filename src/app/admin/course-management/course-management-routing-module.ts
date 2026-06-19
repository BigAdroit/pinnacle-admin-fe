import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourseIndex } from './course-index/course-index';
import { CourseList } from './course-list/course-list';
import { CreateCourse } from './create-course/create-course';
import { Modules } from './modules/modules';
import { CreateModules } from './create-modules/create-modules';
import { Lessons } from './lessons/lessons';
import { CreateLesson } from './create-lesson/create-lesson';

const routes: Routes = [
  {
    path : "",
    component : CourseIndex,
    children : [
      {
        path : "courses",
        component : CourseList
      },
      {
        path : "create-course",
        component : CreateCourse
      },
      {
        path : ":courseId/modules",
        component : Modules
      },
      {
        path: ":courseId/create-module",
        component : CreateModules
      },
      {
        path: ":courseId/:moduleId/lessons",
        component : Lessons
      },
      {
        path: ":courseId/:moduleId/create-lesson",
        component : CreateLesson
      }

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourseManagementRoutingModule { }
