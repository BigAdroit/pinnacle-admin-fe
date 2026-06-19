import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../admin/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  baseurl = environment.baseUrl;
  httpClient = inject(HttpClient)

  createCourse(payload : any){
    const url = `${this.baseurl}api/course/create`;
    return this.httpClient.post(url, payload);
  }

  fetchCourse(){
    const url = `${this.baseurl}api/Course`;
    return this.httpClient.get(url);
  }

  deleteCourse(payload : any){
    const url = `${this.baseurl}api/course/delete`;
    return this.httpClient.delete(url, payload); 
  }

  updateCourse(payload : any){
    const url = `${this.baseurl}api/course/update`;
    return this.httpClient.patch(url, payload);
  }

  activateCourse(payload : any){
    const url = `${this.baseurl}api/course/activate`;
    return this.httpClient.post(url, payload);
  }

  deactivateCourse(payload : any){
    const url = `${this.baseurl}api/course/deactivate`;
    return this.httpClient.post(url, payload);
  }
}
