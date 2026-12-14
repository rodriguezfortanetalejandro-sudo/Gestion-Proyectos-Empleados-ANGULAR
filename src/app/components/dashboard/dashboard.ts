// src/app/components/dashboard/dashboard.ts
import { Component, OnInit, inject } from '@angular/core';
import { ConsultaService } from '../../services/consulta.service';
import { EstadisticasDTO } from '../../models/empleado-proyecto.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {
  private consultaService = inject(ConsultaService);
  estadisticas?: EstadisticasDTO;
  errorMsg = '';

  ngOnInit(): void {
    this.consultaService.getEstadisticas().subscribe({
      next: (data) => (this.estadisticas = data),
      error: () => (this.errorMsg = 'Error al cargar las estadísticas desde la API.')
    });
  }
}