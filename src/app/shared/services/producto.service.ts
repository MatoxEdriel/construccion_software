import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Coca Cola', descripcion: 'Gaseosa 500ml', precio: 2.5, stock: 100, categoriaId: 1 },
    { id: 2, nombre: 'Hamburguesa', descripcion: 'Hamburguesa con queso', precio: 8.0, stock: 30, categoriaId: 2 },
    { id: 3, nombre: 'Pastel de Chocolate', descripcion: 'Porción individual', precio: 4.5, stock: 20, categoriaId: 3 },
  ];
  private nextId = 4;

  getAll(): Producto[] {
    return [...this.productos];
  }

  getById(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  getByCategoria(categoriaId: number): Producto[] {
    return this.productos.filter(p => p.categoriaId === categoriaId);
  }

  create(producto: Omit<Producto, 'id'>): Producto {
    const nuevo = { ...producto, id: this.nextId++ };
    this.productos.push(nuevo);
    return nuevo;
  }

  update(id: number, data: Omit<Producto, 'id'>): Producto | undefined {
    const idx = this.productos.findIndex(p => p.id === id);
    if (idx === -1) return undefined;
    this.productos[idx] = { ...data, id };
    return this.productos[idx];
  }

  delete(id: number): boolean {
    const idx = this.productos.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.productos.splice(idx, 1);
    return true;
  }

  reducirStock(id: number, cantidad: number): boolean {
    const producto = this.productos.find(p => p.id === id);
    if (!producto || producto.stock < cantidad) return false;
    producto.stock -= cantidad;
    return true;
  }
}
