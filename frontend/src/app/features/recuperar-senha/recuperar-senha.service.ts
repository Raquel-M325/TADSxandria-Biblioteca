
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from "../../env";
import {
  RecuperarSenhaSubmit,
  RecuperarSenhaResponseModel
} from './recuperar-senha.model';

@Injectable({
  providedIn: 'root',
})
export class RecuperarSenhaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/auth/recuperar-senha/`;

  update(payload: RecuperarSenhaSubmit): Observable<RecuperarSenhaResponseModel> {
    const body: RecuperarSenhaSubmit = {
      ...payload,
      novaSenha: payload.novaSenha.trim(),
    };

    return this.http.put<RecuperarSenhaResponseModel>(this.apiUrl, body);
  }
}
