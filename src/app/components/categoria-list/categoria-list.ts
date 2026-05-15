import { Component } from '@angular/core';
import { CategoriaService } from '../../shared/services/categoria.service';
import { Categoria } from '../../shared/models/categoria.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  templateUrl: './categoria-list.html',
  styleUrl: './categoria-list.css',
})
export class CategoriaList {
  categorias: Categoria[];

  constructor(private service: CategoriaService) {
    this.categorias = this.service.getAll();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar categoría?')) {
      this.service.delete(id);
      this.categorias = this.service.getAll();
    }
  }
}
