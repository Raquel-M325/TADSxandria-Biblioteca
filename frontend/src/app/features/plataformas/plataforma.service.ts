import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../env';
import { Plataforma } from './plataforma.model';

@Injectable({
  providedIn: 'root',
})
export class PlataformaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/plataformas/`;
  private readonly plataformasSignal = signal<Plataforma[]>([]);
  readonly plataformas = this.plataformasSignal.asReadonly();

  load(): Observable<Plataforma[]> {
    return this.http
      .get<Plataforma[]>(this.apiUrl)
      .pipe(tap((plataformas) => this.plataformasSignal.set(plataformas)));
  }
}
