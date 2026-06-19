import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../admin/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Lessonservice {
  baseurl = environment.baseUrl;
  httpClient = inject(HttpClient)

  createLesson(payload : any){
    const url = `${this.baseurl}api/lesson/create`;
    return this.httpClient.post(url, payload);
  }

  fetchLesson(){
    const url = `${this.baseurl}api/lesson`;
    return this.httpClient.get(url);
  }

  deleteLesson(payload : any){
    const url = `${this.baseurl}api/lesson/delete`;
    return this.httpClient.delete(url, payload); 
  }

  updateLesson(payload : any){
    const url = `${this.baseurl}api/lesson/update`;
    return this.httpClient.patch(url, payload);
  }

  activateLesson(payload : any){
    const url = `${this.baseurl}api/lesson/activate`;
    return this.httpClient.post(url, payload);
  }

  deactivateLesson(payload : any){
    const url = `${this.baseurl}api/lesson/deactivate`;
    return this.httpClient.post(url, payload);
  }
  
}
