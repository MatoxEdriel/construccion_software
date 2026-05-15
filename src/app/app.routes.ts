import { Routes } from '@angular/router';
import { CategoriaList } from './components/categoria-list/categoria-list';
import { CategoriaForm } from './components/categoria-form/categoria-form';
import { ProductoList } from './components/producto-list/producto-list';
import { ProductoForm } from './components/producto-form/producto-form';
import { VentaList } from './components/venta-list/venta-list';
import { VentaForm } from './components/venta-form/venta-form';

export const routes: Routes = [
  { path: '', redirectTo: '/categorias', pathMatch: 'full' },
  { path: 'categorias', component: CategoriaList },
  { path: 'categorias/nueva', component: CategoriaForm },
  { path: 'categorias/editar/:id', component: CategoriaForm },
  { path: 'productos', component: ProductoList },
  { path: 'productos/nuevo', component: ProductoForm },
  { path: 'productos/editar/:id', component: ProductoForm },
  { path: 'ventas', component: VentaList },
  { path: 'ventas/nueva', component: VentaForm },
];
