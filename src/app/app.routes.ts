import { Routes } from '@angular/router';
import { EmpleadoList } from './components/empleado-list/empleado-list';
import { EmpleadoForm } from './components/empleado-form/empleado-form';
import { ProyectoList } from './components/proyecto-list/proyecto-list';
import { ProyectoForm } from './components/proyecto-form/proyecto-form';
import { Asignaciones } from './components/asignaciones/asignaciones';
import { ConsultaProyectos } from './components/consulta-proyectos/consulta-proyecto';
import { ConsultaEmpleados } from './components/consulta-empleados/consulta-empleados';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [
  { path: 'empleados', component: EmpleadoList },
  { path: 'empleados/create', component: EmpleadoForm },
  { path: 'empleados/edit/:id', component: EmpleadoForm },

  { path: 'proyectos', component: ProyectoList },
  { path: 'proyectos/create', component: ProyectoForm },
  { path: 'proyectos/edit/:id', component: ProyectoForm },

  { path: 'asignaciones', component: Asignaciones },
  { path: 'consultas/proyectos', component: ConsultaProyectos },
  { path: 'consultas/empleados', component: ConsultaEmpleados },
  { path: 'dashboard', component: Dashboard },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];