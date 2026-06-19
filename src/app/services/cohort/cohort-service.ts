import { inject, Injectable } from '@angular/core';
import { environment } from '../../admin/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IActionPayload, ICreateCohort, IUpdateCohort } from '../../utilities/interfaces';

@Injectable({
  providedIn: 'root',
})
export class CohortService {
  baseurl = environment.baseUrl;
  httpClient = inject(HttpClient)

  fetchCohort():Observable<any>{
    const url = `${this.baseurl}api/Cohort`
    return this.httpClient.get(url);
  }

  createCohort(payload : ICreateCohort){
    const url = `${this.baseurl}api/Cohort/create`
    return this.httpClient.post(url, payload);
  }

  updateCohort(payload : IUpdateCohort){
    const url = `${this.baseurl}api/Cohort/create`;
    return this.httpClient.patch(url, payload);
  }

  ActivateCohort(payload : IActionPayload){
    const url = `${this.baseurl}api/Cohort/activate`;
    return this.httpClient.post(url, payload);
  }

  DeactivateCohort(payload : IActionPayload){
    const url = `${this.baseurl}api/Cohort/deactivate`;
    return this.httpClient.post(url, payload);
  }

}
