import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Jogos } from './jogos/jogos';

// Liga cada endereço à sua página
export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'jogos', component: Jogos },
];
