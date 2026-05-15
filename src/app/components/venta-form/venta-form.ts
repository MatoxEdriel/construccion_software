import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../shared/models/producto.model';
import { VentaDetalle } from '../../shared/models/venta.model';
import { VentaService } from '../../shared/services/venta.service';
import { ProductoService } from '../../shared/services/producto.service';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './venta-form.html',
  styleUrl: './venta-form.css',
})
export class VentaForm {
  cliente = '';
  productosDisponibles: Producto[];
  productoSeleccionado = 0;
  cantidad = 1;
  detalles: VentaDetalle[] = [];

  constructor(
    private ventaService: VentaService,
    private productoService: ProductoService,
    private router: Router
  ) {
    this.productosDisponibles = this.productoService.getAll().filter(p => p.stock > 0);
  }

  getProductoNombre(id: number): string {
    return this.productoService.getById(id)?.nombre ?? '-';
  }

  getProductoPrecio(id: number): number {
    return this.productoService.getById(id)?.precio ?? 0;
  }

  get total(): number {
    return this.detalles.reduce((s, d) => s + d.precio * d.cantidad, 0);
  }

  agregarDetalle() {
    if (!this.productoSeleccionado || this.cantidad < 1) return;
    const precio = this.getProductoPrecio(this.productoSeleccionado);
    const existente = this.detalles.find(d => d.productoId === this.productoSeleccionado);
    if (existente) {
      existente.cantidad += this.cantidad;
    } else {
      this.detalles.push({ productoId: this.productoSeleccionado, cantidad: this.cantidad, precio });
    }
    this.productoSeleccionado = 0;
    this.cantidad = 1;
  }

  quitarDetalle(productoId: number) {
    this.detalles = this.detalles.filter(d => d.productoId !== productoId);
  }

  guardar() {
    if (!this.cliente || this.detalles.length === 0) return;
    const venta = this.ventaService.crear(this.cliente, this.detalles);
    if (venta) {
      this.router.navigate(['/ventas']);
    } else {
      alert('Stock insuficiente para completar la venta');
    }
  }
}
