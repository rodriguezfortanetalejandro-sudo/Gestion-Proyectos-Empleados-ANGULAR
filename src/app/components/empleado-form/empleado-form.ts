import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-empleado-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './empleado-form.html'
})
export class EmpleadoForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private empleadoService = inject(EmpleadoService);

  empleadoId?: number;
  esEdicion = false;
  errorMsg = '';

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellidos: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    departamento: ['', [Validators.required]],
    salario: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.empleadoId = Number(idParam);
      this.empleadoService.getById(this.empleadoId).subscribe({
        next: (emp) => this.form.patchValue(emp),
        error: () => (this.errorMsg = 'No se pudo cargar el empleado.')
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMsg = '';
    const datos = this.form.getRawValue() as Empleado;

    if (this.esEdicion && this.empleadoId) {
      this.empleadoService.update(this.empleadoId, datos).subscribe({
        next: () => this.router.navigate(['/empleados']),
        error: () => (this.errorMsg = 'Error al actualizar el empleado.')
      });
    } else {
      this.empleadoService.create(datos).subscribe({
        next: () => this.router.navigate(['/empleados']),
        error: () => (this.errorMsg = 'Error al crear el empleado.')
      });
    }
  }
}