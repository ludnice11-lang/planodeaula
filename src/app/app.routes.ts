import { Routes } from '@angular/router';
import { ArLivre } from './ar-livre/ar-livre';
import { Artes } from './artes/artes';
import { Grupo } from './grupo/grupo';
import { Inicio } from './inicio/inicio';
import { Jogos } from './jogos/jogos';
import { SalaDeAula } from './sala-de-aula/sala-de-aula';
import { Tabuleiro } from './tabuleiro/tabuleiro';
import { Turma } from './turma/turma';

// Liga cada endereço à sua página
export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'artes', component: Artes },
  { path: 'jogos', component: Jogos },
  { path: 'jogos/sala-de-aula', component: SalaDeAula },
  { path: 'jogos/ar-livre', component: ArLivre },
  { path: 'jogos/grupo', component: Grupo },
  { path: 'jogos/tabuleiro', component: Tabuleiro },

  // :ano muda conforme a turma escolhida
  { path: 'turma/:ano', component: Turma },
  { path: 'turma/:ano/artes', component: Artes },
  { path: 'turma/:ano/jogos', component: Jogos },
  { path: 'turma/:ano/jogos/sala-de-aula', component: SalaDeAula },
  { path: 'turma/:ano/jogos/ar-livre', component: ArLivre },
  { path: 'turma/:ano/jogos/grupo', component: Grupo },
  { path: 'turma/:ano/jogos/tabuleiro', component: Tabuleiro },
];
