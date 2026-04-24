import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment';
import { HttpClient } from '@angular/common/http';
import { SignIn } from '../model/signIn.model';

@Injectable({
  providedIn: 'root'
})
export class SignInService {

  constructor(private http: HttpClient) { }

  signIn(signIn: SignIn): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/signIn`, signIn);
  }
}
