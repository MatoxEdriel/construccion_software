import { Injectable } from '@angular/core';
import { Categoria } from '../models/categoria.model';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private categorias: Categoria[] = [
    { id: 1, nombre: 'Bebidas', descripcion: 'Bebidas frías y calientes' },
    { id: 2, nombre: 'Comida Rápida', descripcion: 'Hamburguesas, pizzas y más' },
    { id: 3, nombre: 'Postres', descripcion: 'Pasteles, helados y dulces' },
  ];
  private nextId = 4;

  getAll(): Categoria[] {
    return [...this.categorias];
  }

  getById(id: number): Categoria | undefined {
    return this.categorias.find(c => c.id === id);
  }

  create(categoria: Omit<Categoria, 'id'>): Categoria {
    const nueva = { ...categoria, id: this.nextId++ };
    this.categorias.push(nueva);
    return nueva;
  }

  update(id: number, data: Omit<Categoria, 'id'>): Categoria | undefined {
    const idx = this.categorias.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    this.categorias[idx] = { ...data, id };
    return this.categorias[idx];
  }

  delete(id: number): boolean {
    const idx = this.categorias.findIndex(c => c.id === id);
    if (idx === -1) return false;
    this.categorias.splice(idx, 1);
    return true;
  }
}
