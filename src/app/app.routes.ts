import { Routes } from '@angular/router';
import { ArLivre } from './ar-livre/ar-livre';
import { Artes } from './artes/artes';
import { EscolherTurma } from './escolher-turma/escolher-turma';
import { Expressoes } from './expressoes/expressoes';
import { Grupo } from './grupo/grupo';
import { Inicio } from './inicio/inicio';
import { Jogos } from './jogos/jogos';
import { SalaDeAula } from './sala-de-aula/sala-de-aula';
import { Tabuleiro } from './tabuleiro/tabuleiro';
import { Turma } from './turma/turma';

// Liga cada endereço à sua página
export const routes: Routes = [
  { path: '', component: Inicio },

  // Categorias do menu: primeiro escolhe-se a turma
  {
    path: 'expressoes',
    component: EscolherTurma,
    data: { titulo: 'Expressões Dramáticas', categoria: 'expressoes' },
  },
  { path: 'artes', component: EscolherTurma, data: { titulo: 'Artes', categoria: 'artes' } },
  { path: 'jogos', component: EscolherTurma, data: { titulo: 'Jogos', categoria: 'jogos' } },

  // :ano muda conforme a turma escolhida
  { path: 'turma/:ano', component: Turma },
  { path: 'turma/:ano/expressoes', component: Expressoes },
  { path: 'turma/:ano/artes', component: Artes },
  { path: 'turma/:ano/jogos', component: Jogos },
  { path: 'turma/:ano/jogos/sala-de-aula', component: SalaDeAula },
  { path: 'turma/:ano/jogos/ar-livre', component: ArLivre },
  { path: 'turma/:ano/jogos/grupo', component: Grupo },
  { path: 'turma/:ano/jogos/tabuleiro', component: Tabuleiro },
];
