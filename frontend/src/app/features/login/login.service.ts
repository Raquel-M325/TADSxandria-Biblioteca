import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from "../../env";
import { LoginModel, LoginResponseModel,  } from './login.model';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/auth/login/`;
  
  login(payload: LoginModel): Observable<LoginResponseModel> {
    return this.http.post<LoginResponseModel>(this.apiUrl, payload);
  }
  
}
