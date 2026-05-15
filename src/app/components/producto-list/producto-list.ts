import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../shared/models/producto.model';
import { Categoria } from '../../shared/models/categoria.model';
import { ProductoService } from '../../shared/services/producto.service';
import { CategoriaService } from '../../shared/services/categoria.service';

@Component({
  imports: [RouterLink],
  templateUrl: './producto-list.html',
  styleUrl: './producto-list.css',
})
export class ProductoList {
  productos: Producto[];
  categorias: Categoria[];

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) {
    this.productos = this.productoService.getAll();
    this.categorias = this.categoriaService.getAll();
  }

  getCategoriaNombre(categoriaId: number): string {
    return this.categorias.find(c => c.id === categoriaId)?.nombre ?? '-';
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar producto?')) {
      this.productoService.delete(id);
      this.productos = this.productoService.getAll();
    }
  }
}
