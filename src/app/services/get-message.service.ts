import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class GetMessageService {
  baseUrl: string = environment.nodeAppUrl;

  constructor(private http: HttpClient) { }

  //  Get
  addMessage(endpoint: string, paylod: any){
    return this.http.get(this.baseUrl + endpoint, paylod)
  }
}
