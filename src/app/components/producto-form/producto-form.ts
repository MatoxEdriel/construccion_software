import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../shared/services/producto.service';
import { CategoriaService } from '../../shared/services/categoria.service';
import { Producto } from '../../shared/models/producto.model';
import { Categoria } from '../../shared/models/categoria.model';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css',
})
export class ProductoForm implements OnInit {
  modelo: Omit<Producto, 'id'> = { nombre: '', descripcion: '', precio: 0, stock: 0, categoriaId: 0 };
  editando = false;
  idEditar?: number;
  categorias: Categoria[];

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.categorias = this.categoriaService.getAll();
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEditar = +id;
      const p = this.productoService.getById(this.idEditar);
      if (p) {
        this.modelo = { nombre: p.nombre, descripcion: p.descripcion, precio: p.precio, stock: p.stock, categoriaId: p.categoriaId };
        this.editando = true;
      }
    }
  }

  guardar() {
    if (this.editando && this.idEditar) {
      this.productoService.update(this.idEditar, this.modelo);
    } else {
      this.productoService.create(this.modelo);
    }
    this.router.navigate(['/productos']);
  }
}
