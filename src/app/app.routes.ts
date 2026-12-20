import { Routes } from '@angular/router';
import { ArLivre } from './ar-livre/ar-livre';
import { Artes } from './artes/artes';
import { AtividadeFisica } from './atividade-fisica/atividade-fisica';
import { categorias } from './categorias';
import { Cidadania } from './cidadania/cidadania';
import { EmBreve } from './em-breve/em-breve';
import { EscolherTurma } from './escolher-turma/escolher-turma';
import { EstudoDoMeio } from './estudo-do-meio/estudo-do-meio';
import { Expressoes } from './expressoes/expressoes';
import { Grupo } from './grupo/grupo';
import { Ingles } from './ingles/ingles';
import { Inicio } from './inicio/inicio';
import { Jogos } from './jogos/jogos';
import { Leitura } from './leitura/leitura';
import { Matematica } from './matematica/matematica';
import { MoralCatolica } from './moral-catolica/moral-catolica';
import { Portugues } from './portugues/portugues';
import { Relatorio } from './relatorio/relatorio';
import { Relatorios } from './relatorios/relatorios';
import { SalaDeAula } from './sala-de-aula/sala-de-aula';
import { Tabuleiro } from './tabuleiro/tabuleiro';
import { Turma } from './turma/turma';

// Liga cada endereço à sua página
export const routes: Routes = [
  { path: '', component: Inicio },

  // Categorias do menu: primeiro escolhe-se a turma
  ...categorias.map((categoria) => ({
    path: categoria.endereco,
    component: EscolherTurma,
    data: { titulo: categoria.nome, categoria: categoria.endereco },
  })),

  // Educação de Infância: primeiro a lista de salas, depois a sala escolhida.
  // loadComponent só descarrega a página quando alguém a abre
  {
    path: 'educacao-de-infancia',
    loadComponent: () => import('./infancia/infancia').then((ficheiro) => ficheiro.Infancia),
  },
  {
    path: 'educacao-de-infancia/:sala',
    loadComponent: () =>
      import('./sala-infancia/sala-infancia').then((ficheiro) => ficheiro.SalaInfancia),
  },
  {
    path: 'educacao-de-infancia/tema/:tema',
    loadComponent: () =>
      import('./tema-infancia/tema-infancia').then((ficheiro) => ficheiro.TemaInfancia),
  },

  // Músicas para a Educação de Infância
  {
    path: 'playlist',
    loadComponent: () => import('./playlist/playlist').then((ficheiro) => ficheiro.Playlist),
  },

  // Relatórios: primeiro a lista de salas, depois a sala escolhida
  { path: 'relatorios', component: Relatorios },
  { path: 'relatorios/:sala', component: Relatorio },

  // :ano muda conforme a turma escolhida
  { path: 'turma/:ano', component: Turma },
  { path: 'turma/:ano/expressoes', component: Expressoes },
  { path: 'turma/:ano/artes', component: Artes },
  { path: 'turma/:ano/matematica', component: Matematica },
  { path: 'turma/:ano/estudo-do-meio', component: EstudoDoMeio },
  { path: 'turma/:ano/portugues', component: Portugues },
  { path: 'turma/:ano/atividade-fisica', component: AtividadeFisica },
  { path: 'turma/:ano/cidadania', component: Cidadania },
  { path: 'turma/:ano/moral-catolica', component: MoralCatolica },
  { path: 'turma/:ano/ingles', component: Ingles },
  { path: 'turma/:ano/leitura', component: Leitura },
  { path: 'turma/:ano/jogos', component: Jogos },
  { path: 'turma/:ano/jogos/sala-de-aula', component: SalaDeAula },
  { path: 'turma/:ano/jogos/ar-livre', component: ArLivre },
  { path: 'turma/:ano/jogos/grupo', component: Grupo },
  { path: 'turma/:ano/jogos/tabuleiro', component: Tabuleiro },

  // As categorias sem página própria mostram "Em breve"
  ...categorias.map((categoria) => ({
    path: 'turma/:ano/' + categoria.endereco,
    component: EmBreve,
    data: { titulo: categoria.nome },
  })),
];
