import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Jogos } from './jogos/jogos';
import { SalaDeAula } from './sala-de-aula/sala-de-aula';

// Liga cada endereço à sua página
export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'jogos', component: Jogos },
  { path: 'jogos/sala-de-aula', component: SalaDeAula },
];
