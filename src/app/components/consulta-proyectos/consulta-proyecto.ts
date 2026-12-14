// src/app/components/consulta-proyectos/consulta-proyectos.ts
import { Component, OnInit, inject } from '@angular/core';
import { ConsultaService } from '../../services/consulta.service';
import { ProyectoConEmpleadoDTO } from '../../models/empleado-proyecto.model';

@Component({
  selector: 'app-consulta-proyectos',
  templateUrl: './consulta-proyecto.html'
})
export class ConsultaProyectos implements OnInit {
  private consultaService = inject(ConsultaService);
  filas: ProyectoConEmpleadoDTO[] = [];
  errorMsg = '';

  ngOnInit(): void {
    this.consultaService.getProyectosConEmpleados().subscribe({
      next: (data) => (this.filas = data),
      error: () => (this.errorMsg = 'Error al obtener la consulta de proyectos con empleados.')
    });
  }
}