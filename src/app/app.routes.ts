import { Routes } from '@angular/router';
import { BuscadorComponent } from './components/buscador/buscador.component';

export const routes: Routes = [
  { path: '', component: BuscadorComponent },
  { path: 'buscar', component: BuscadorComponent },
  { path: '**', redirectTo: '' }
];
