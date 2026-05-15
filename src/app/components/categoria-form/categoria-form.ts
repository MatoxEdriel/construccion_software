import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CategoriaService } from '../../shared/services/categoria.service';
import { Categoria } from '../../shared/models/categoria.model';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.css',
})
export class CategoriaForm implements OnInit {
  modelo: Omit<Categoria, 'id'> = { nombre: '', descripcion: '' };
  editando = false;
  idEditar?: number;

  constructor(
    private service: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEditar = +id;
      const cat = this.service.getById(this.idEditar);
      if (cat) {
        this.modelo = { nombre: cat.nombre, descripcion: cat.descripcion };
        this.editando = true;
      }
    }
  }

  guardar() {
    if (this.editando && this.idEditar) {
      this.service.update(this.idEditar, this.modelo);
    } else {
      this.service.create(this.modelo);
    }
    this.router.navigate(['/categorias']);
  }
}
