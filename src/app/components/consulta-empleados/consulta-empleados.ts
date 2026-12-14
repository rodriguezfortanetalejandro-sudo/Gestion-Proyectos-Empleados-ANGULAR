// src/app/components/consulta-empleados/consulta-empleados.ts
import { Component, OnInit, inject } from '@angular/core';
import { ConsultaService } from '../../services/consulta.service';
import { EmpleadoConProyectoDTO } from '../../models/empleado-proyecto.model';

@Component({
  selector: 'app-consulta-empleados',
  templateUrl: './consulta-empleados.html'
})
export class ConsultaEmpleados implements OnInit {
  private consultaService = inject(ConsultaService);
  filas: EmpleadoConProyectoDTO[] = [];
  errorMsg = '';

  ngOnInit(): void {
    this.consultaService.getEmpleadosConProyectos().subscribe({
      next: (data) => (this.filas = data),
      error: () => (this.errorMsg = 'Error al obtener la consulta de empleados y proyectos.')
    });
  }
}