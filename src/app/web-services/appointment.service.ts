import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {


  constructor(private http: HttpClient) { }

  createAppointment(data: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/appointment`, data);
  }

  getAppointments(page: number, size: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/appointments`, {
      params: { page, size }
    });
  }
}
