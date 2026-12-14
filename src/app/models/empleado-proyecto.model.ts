export interface EmpleadoProyecto {
  id?: number;
  empleado_id: number;
  proyecto_id: number;
  horas_asignadas: number;
  fecha_asignacion: string;
  rol: string;
}

// Fila devuelta por el backend mediante INNER JOIN entre las 3 tablas
export interface ProyectoConEmpleadoDTO {
  proyecto_nombre: string;
  proyecto_estado: string;
  empleado_nombre_completo: string;
  departamento: string;
  rol: string;
  horas_asignadas: number;
}

// Fila devuelta por el backend mediante LEFT JOIN para todos los empleados
export interface EmpleadoConProyectoDTO {
  empleado_id: number;
  empleado_nombre_completo: string;
  email: string;
  departamento: string;
  salario: number;
  proyecto_id?: number | null;
  proyecto_nombre?: string | null;
  proyecto_estado?: string | null;
  rol?: string | null;
  horas_asignadas?: number | null;
}

export interface EstadisticasDTO {
  total_empleados: number;
  total_proyectos: number;
  proyectos_activos: number;
  proyectos_finalizados: number;
  empleados_sin_proyectos: number;
  total_horas_asignadas: number;
}