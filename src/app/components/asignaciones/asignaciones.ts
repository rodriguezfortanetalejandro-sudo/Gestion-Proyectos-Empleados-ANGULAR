import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AsignacionService } from '../../services/asignacion.service';
import { EmpleadoService } from '../../services/empleado.service';
import { ProyectoService } from '../../services/proyecto.service';
import { EmpleadoProyecto } from '../../models/empleado-proyecto.model';
import { Empleado } from '../../models/empleado.model';
import { Proyecto } from '../../models/proyecto.model';

@Component({
  selector: 'app-asignaciones',
  imports: [ReactiveFormsModule],
  templateUrl: './asignaciones.html'
})
export class Asignaciones implements OnInit {
  private fb = inject(FormBuilder);
  private asignacionService = inject(AsignacionService);
  private empleadoService = inject(EmpleadoService);
  private proyectoService = inject(ProyectoService);

  asignaciones: EmpleadoProyecto[] = [];
  empleados: Empleado[] = [];
  proyectos: Proyecto[] = [];
  editandoId?: number;
  errorMsg = '';

  form = this.fb.group({
    empleado_id: [0, [Validators.required, Validators.min(1)]],
    proyecto_id: [0, [Validators.required, Validators.min(1)]],
    horas_asignadas: [1, [Validators.required, Validators.min(1)]],
    fecha_asignacion: ['', [Validators.required]],
    rol: ['', [Validators.required]]
  });

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.empleadoService.getAll().subscribe({
      next: (data) => (this.empleados = data),
      error: () => (this.errorMsg = 'Error al cargar empleados.')
    });

    this.proyectoService.getAll().subscribe({
      next: (data) => (this.proyectos = data),
      error: () => (this.errorMsg = 'Error al cargar proyectos.')
    });

    this.cargarAsignaciones();
  }

  cargarAsignaciones(): void {
    this.asignacionService.getAll().subscribe({
      next: (data) => (this.asignaciones = data),
      error: () => (this.errorMsg = 'Error al cargar asignaciones.')
    });
  }

  private existeDuplicado(empleadoId: number, proyectoId: number, excluirId?: number): boolean {
    return this.asignaciones.some(
      (a) =>
        Number(a.empleado_id) === Number(empleadoId) &&
        Number(a.proyecto_id) === Number(proyectoId) &&
        a.id !== excluirId
    );
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMsg = '';
    const valores = this.form.getRawValue();
    const payload: EmpleadoProyecto = {
      empleado_id: Number(valores.empleado_id),
      proyecto_id: Number(valores.proyecto_id),
      horas_asignadas: Number(valores.horas_asignadas),
      fecha_asignacion: valores.fecha_asignacion ?? '',
      rol: valores.rol ?? ''
    };

    if (this.existeDuplicado(payload.empleado_id, payload.proyecto_id, this.editandoId)) {
      this.errorMsg = 'Este empleado ya está asignado a este proyecto.';
      return;
    }

    if (this.editandoId) {
      this.asignacionService.update(this.editandoId, payload).subscribe({
        next: () => {
          this.cancelarEdicion();
          this.cargarAsignaciones();
        },
        error: () => (this.errorMsg = 'No se pudo actualizar la asignación.')
      });
    } else {
      this.asignacionService.create(payload).subscribe({
        next: () => {
          this.form.reset({ horas_asignadas: 1, empleado_id: 0, proyecto_id: 0 });
          this.cargarAsignaciones();
        },
        error: () => (this.errorMsg = 'No se pudo crear la asignación.')
      });
    }
  }

  editar(asig: EmpleadoProyecto): void {
    this.editandoId = asig.id;
    this.errorMsg = '';
    this.form.patchValue({
      empleado_id: asig.empleado_id,
      proyecto_id: asig.proyecto_id,
      horas_asignadas: asig.horas_asignadas,
      fecha_asignacion: asig.fecha_asignacion,
      rol: asig.rol
    });
  }

  cancelarEdicion(): void {
    this.editandoId = undefined;
    this.errorMsg = '';
    this.form.reset({ horas_asignadas: 1, empleado_id: 0, proyecto_id: 0 });
  }

  eliminar(id: number | undefined): void {
    if (!id) return;
    this.asignacionService.delete(id).subscribe({
      next: () => this.cargarAsignaciones(),
      error: () => (this.errorMsg = 'No se pudo eliminar la asignación.')
    });
  }

  nombreEmpleado(id: number): string {
    const emp = this.empleados.find((e) => e.id === id);
    return emp ? `${emp.nombre} ${emp.apellidos}` : `ID ${id}`;
  }

  nombreProyecto(id: number): string {
    const proy = this.proyectos.find((p) => p.id === id);
    return proy ? proy.nombre : `ID ${id}`;
  }
}