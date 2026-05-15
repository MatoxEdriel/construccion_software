import { Injectable } from '@angular/core';
import { Venta, VentaDetalle } from '../models/venta.model';
import { ProductoService } from './producto.service';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private ventas: Venta[] = [];
  private nextId = 1;

  constructor(private productoService: ProductoService) {}

  getAll(): Venta[] {
    return [...this.ventas];
  }

  getById(id: number): Venta | undefined {
    return this.ventas.find(v => v.id === id);
  }

  crear(cliente: string, detalles: VentaDetalle[]): Venta | null {
    for (const d of detalles) {
      const ok = this.productoService.reducirStock(d.productoId, d.cantidad);
      if (!ok) return null;
    }

    const total = detalles.reduce((sum, d) => sum + d.precio * d.cantidad, 0);
    const venta: Venta = {
      id: this.nextId++,
      fecha: new Date(),
      cliente,
      total,
      detalles,
    };
    this.ventas.push(venta);
    return venta;
  }

  delete(id: number): boolean {
    const idx = this.ventas.findIndex(v => v.id === id);
    if (idx === -1) return false;
    this.ventas.splice(idx, 1);
    return true;
  }
}
