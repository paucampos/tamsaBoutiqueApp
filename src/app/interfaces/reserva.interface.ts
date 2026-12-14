import { Producto } from './producto.interface';

export interface LineaReserva {
  clave: string;
  producto: Producto;
  varianteId: string;
  talla: string;
  color: string;
  cantidad: number;
}

export interface ResultadoReserva {
  exitoso: boolean;
  mensaje: string;
}

export type EstadoPedido = 'en_revision' | 'confirmado' | 'rechazado';

export interface Pedido {
  id: string;
  fecha: string;
  lineas: LineaReserva[];
  unidades: number;
  total: number;
  comprobante: string;
  comprobanteId?: string;
  usuarioId?: string;
  estado: EstadoPedido;

  // Información de revisión
  fechaRevision?: string;
  administradorId?: string;
  motivoRechazo?: string;
}
