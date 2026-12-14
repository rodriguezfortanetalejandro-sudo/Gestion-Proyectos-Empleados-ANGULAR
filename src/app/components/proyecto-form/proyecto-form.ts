import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto.model';

@Component({
  selector: 'app-proyecto-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './proyecto-form.html'
})
export class ProyectoForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private proyectoService = inject(ProyectoService);

  proyectoId?: number;
  esEdicion = false;
  errorMsg = '';

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    descripcion: ['', [Validators.required]],
    fecha_inicio: ['', [Validators.required]],
    fecha_fin: ['', [Validators.required]],
    presupuesto: [0, [Validators.required, Validators.min(0)]],
    estado: ['Activo', [Validators.required]]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.proyectoId = Number(idParam);
      this.proyectoService.getById(this.proyectoId).subscribe({
        next: (proy) => this.form.patchValue(proy),
        error: () => (this.errorMsg = 'No se pudo cargar el proyecto.')
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMsg = '';
    const datos = this.form.getRawValue() as Proyecto;

    if (this.esEdicion && this.proyectoId) {
      this.proyectoService.update(this.proyectoId, datos).subscribe({
        next: () => this.router.navigate(['/proyectos']),
        error: () => (this.errorMsg = 'Error al actualizar el proyecto.')
      });
    } else {
      this.proyectoService.create(datos).subscribe({
        next: () => this.router.navigate(['/proyectos']),
        error: () => (this.errorMsg = 'Error al crear el proyecto.')
      });
    }
  }
}