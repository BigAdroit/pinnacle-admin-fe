import { Injectable, signal } from '@angular/core';
import { ICohort, ICourse } from '../../utilities/interfaces';

@Injectable({
  providedIn: 'root',
})
export class SignalService {
  
  private readonly _cohorts = signal<Array<ICohort>>([]);

  public readonly cohorts = this._cohorts.asReadonly();

  private readonly _courses = signal<Array<ICourse>>([]);

  public readonly courses = this._courses.asReadonly();

  setCohort(cohorts : Array<ICohort>){
    this._cohorts.set(cohorts);
  }

  setCourse(courses : Array<ICourse>){
    this._courses.set(courses);
  }

  
}
