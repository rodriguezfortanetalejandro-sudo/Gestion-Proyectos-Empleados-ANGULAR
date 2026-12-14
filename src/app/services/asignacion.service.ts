import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmpleadoProyecto } from '../models/empleado-proyecto.model';

@Injectable({ providedIn: 'root' })
export class AsignacionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/asignaciones';

  getAll(): Observable<EmpleadoProyecto[]> {
    return this.http.get<EmpleadoProyecto[]>(this.apiUrl);
  }

  create(asignacion: EmpleadoProyecto): Observable<EmpleadoProyecto> {
    return this.http.post<EmpleadoProyecto>(this.apiUrl, asignacion);
  }

  update(id: number, asignacion: EmpleadoProyecto): Observable<EmpleadoProyecto> {
    return this.http.put<EmpleadoProyecto>(`${this.apiUrl}/${id}`, asignacion);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}