import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SurgeryService {

  constructor(private http: HttpClient) { }

  getSurgeries(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/surgeries`);
  }
}
