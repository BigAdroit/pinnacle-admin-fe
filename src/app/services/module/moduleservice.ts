import { inject, Injectable } from '@angular/core';
import { environment } from '../../admin/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Moduleservice {
  baseUrl = environment.baseUrl;
  httpClient = inject(HttpClient);

  fetchModule(){
    const url = `${this.baseUrl}api/Module`;
    return this.httpClient.get(url);
  }

  createModule(payload : any){
    const url =`${this.baseUrl}api/Module/create`;
    return this.httpClient.post(url, payload)
  }

  updateModule(payload : any){
    const url = `${this.baseUrl}api/Module/update`;
    return this.httpClient.patch(url, payload);
  }

  activateModule(payload : any){
    const url = `${this.baseUrl}api/Module/activate`;
    return this.httpClient.post(url, payload);
  }

  deactivateModule(payload : any){
    const url = `${this.baseUrl}api/Module/deactivate`;
    return this.httpClient.post(url, payload);
  }

}
