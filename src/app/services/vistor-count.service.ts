import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class VistorCountService {
  baseUrl: string = environment.nodeAppUrl;


  constructor(private http: HttpClient) { }

  // incrementCount(endpoint: string) {
  //   return this.http.get(this.baseUrl + endpoint); // Replace this with your backend URL
  // }

  incrementVisitorCount(): void {
    this.http.post(this.baseUrl, {}).subscribe(
      (response) => {
        console.log('Visitor count incremented successfully', response);
      },
      (error) => {
        console.error('Error incrementing visitor count', error);
      }
    );
  }


}
