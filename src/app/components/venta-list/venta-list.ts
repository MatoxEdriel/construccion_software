import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Venta } from '../../shared/models/venta.model';
import { VentaService } from '../../shared/services/venta.service';

@Component({
  imports: [RouterLink, DatePipe],
  templateUrl: './venta-list.html',
  styleUrl: './venta-list.css',
})
export class VentaList {
  ventas: Venta[];

  constructor(private ventaService: VentaService) {
    this.ventas = this.ventaService.getAll();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar venta?')) {
      this.ventaService.delete(id);
      this.ventas = this.ventaService.getAll();
    }
  }
}
