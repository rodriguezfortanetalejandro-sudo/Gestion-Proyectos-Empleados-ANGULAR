export type EstadoProyecto = 'Activo' | 'Finalizado' | 'Pendiente';

export interface Proyecto {
  id?: number;
  nombre: string;
  descripcion: string;
  fecha_inicio: string;
  fecha_fin: string;
  presupuesto: number;
  estado: EstadoProyecto | string;
}