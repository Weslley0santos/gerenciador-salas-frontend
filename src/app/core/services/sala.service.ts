import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Recurso } from './recurso.service';
import { environment } from '../../../environments/environment';

export interface Sala {
  id?: number;
  nome: string;
  capacidade: number;
  local: string;
  recursos?: Recurso[];
  recursosIds?: number[];
}

@Injectable({
  providedIn: 'root'
})
export class SalaService {
  private readonly API = `${environment.apiUrl}/salas`;

  constructor(private http: HttpClient) { }

  listar(): Observable<Sala[]> {
    return this.http.get<Sala[]>(this.API);
  }

  buscarPorId(id: number): Observable<Sala> {
    return this.http.get<Sala>(`${this.API}/${id}`);
  }

  criar(sala: Sala): Observable<Sala> {
    return this.http.post<Sala>(this.API, sala);
  }

  // Novo: Atualizar (PUT)
  atualizar(id: number, sala: Sala): Observable<Sala> {
    return this.http.put<Sala>(`${this.API}/${id}`, sala);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
