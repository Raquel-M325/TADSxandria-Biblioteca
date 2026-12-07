import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../env';
import { Tecnologia } from './tecnologia.model';

@Injectable({
  providedIn: 'root',
})
export class TecnologiaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/tecnologias/`;
  private readonly tecnologiasSignal = signal<Tecnologia[]>([]);
  readonly tecnologias = this.tecnologiasSignal.asReadonly();

  load(): Observable<Tecnologia[]> {
    return this.http
      .get<Tecnologia[]>(this.apiUrl)
      .pipe(tap((tecnologias) => this.tecnologiasSignal.set(tecnologias)));
  }
}
