import { Producto } from './producto.model';

export interface VentaDetalle {
  productoId: number;
  cantidad: number;
  precio: number;
}

export interface Venta {
  id: number;
  fecha: Date;
  cliente: string;
  total: number;
  detalles: VentaDetalle[];
}
