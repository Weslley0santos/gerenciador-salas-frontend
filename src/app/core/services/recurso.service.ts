import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Recurso {
  id?: number;
  nome: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecursoService {
  private readonly API = `${environment.apiUrl}/recursos`;

  constructor(private http: HttpClient) { }

  listar(): Observable<Recurso[]> {
    return this.http.get<Recurso[]>(this.API);
  }

  // Novo: Buscar por ID para edição
  buscarPorId(id: number): Observable<Recurso> {
    return this.http.get<Recurso>(`${this.API}/${id}`);
  }

  criar(recurso: Recurso): Observable<Recurso> {
    return this.http.post<Recurso>(this.API, recurso);
  }

  // Novo: Atualizar (PUT)
  atualizar(id: number, recurso: Recurso): Observable<Recurso> {
    return this.http.put<Recurso>(`${this.API}/${id}`, recurso);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
