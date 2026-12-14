import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto.model';

@Component({
  selector: 'app-proyecto-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './proyecto-list.html'
})
export class ProyectoList implements OnInit {
  private proyectoService = inject(ProyectoService);

  proyectos: Proyecto[] = [];
  nombreFiltro = '';
  estadoFiltro = '';
  errorMsg = '';

  ngOnInit(): void {
    this.cargarProyectos();
  }

  cargarProyectos(): void {
    this.errorMsg = '';
    this.proyectoService.getAll(this.nombreFiltro, this.estadoFiltro).subscribe({
      next: (data) => (this.proyectos = data),
      error: () => (this.errorMsg = 'Error al cargar los proyectos.')
    });
  }

  filtrar(): void {
    this.cargarProyectos();
  }

  limpiarFiltros(): void {
    this.nombreFiltro = '';
    this.estadoFiltro = '';
    this.cargarProyectos();
  }

  eliminar(id: number | undefined): void {
    if (!id) return;
    this.proyectoService.delete(id).subscribe({
      next: () => this.cargarProyectos(),
      error: () => (this.errorMsg = 'No se pudo eliminar el proyecto.')
    });
  }
}