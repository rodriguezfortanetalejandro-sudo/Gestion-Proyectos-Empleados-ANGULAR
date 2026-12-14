import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  EmpleadoConProyectoDTO,
  EstadisticasDTO,
  ProyectoConEmpleadoDTO
} from '../models/empleado-proyecto.model';

@Injectable({ providedIn: 'root' })
export class ConsultaService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api';

  // Resuelto en backend con INNER JOIN entre EMPLEADOS, PROYECTOS y EMPLEADO_PROYECTO
  getProyectosConEmpleados(): Observable<ProyectoConEmpleadoDTO[]> {
    return this.http.get<ProyectoConEmpleadoDTO[]>(`${this.baseUrl}/consultas/proyectos`);
  }

  // Resuelto en backend con LEFT JOIN para incluir empleados sin proyecto
  getEmpleadosConProyectos(): Observable<EmpleadoConProyectoDTO[]> {
    return this.http.get<EmpleadoConProyectoDTO[]>(`${this.baseUrl}/consultas/empleados`);
  }

  getEstadisticas(): Observable<EstadisticasDTO> {
    return this.http.get<EstadisticasDTO>(`${this.baseUrl}/estadisticas`);
  }
}