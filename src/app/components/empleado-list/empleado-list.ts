import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-empleado-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './empleado-list.html'
})
export class EmpleadoList implements OnInit {
  private empleadoService = inject(EmpleadoService);

  empleados: Empleado[] = [];
  terminoBusqueda = '';
  errorMsg = '';

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.errorMsg = '';
    this.empleadoService.getAll(this.terminoBusqueda).subscribe({
      next: (data) => (this.empleados = data),
      error: () => (this.errorMsg = 'Error al cargar los empleados desde la API.')
    });
  }

  buscar(): void {
    this.cargarEmpleados();
  }

  limpiarBusqueda(): void {
    this.terminoBusqueda = '';
    this.cargarEmpleados();
  }

  eliminar(id: number | undefined): void {
    if (!id) return;
    this.empleadoService.delete(id).subscribe({
      next: () => this.cargarEmpleados(),
      error: () => (this.errorMsg = 'No se pudo eliminar el empleado.')
    });
  }
}