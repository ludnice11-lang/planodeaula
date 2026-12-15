import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-cidadania',
  templateUrl: './cidadania.html',
})
export class Cidadania {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Eu e os outros',
    'Conviver e cuidar',
    'Participar e compreender',
    'Pensar e agir',
    'Cidadãos do mundo',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Formar crianças conscientes, responsáveis e participativas, promovendo o respeito pelos direitos humanos, a igualdade, a inclusão, o cuidado com o ambiente e a resolução pacífica de conflitos, com a mediação do professor.';

  dicas = [
    'Espaço seguro: ninguém é obrigado a partilhar experiências pessoais.',
    'Casos inventados: usar personagens, e nunca situações reais de alunos da turma.',
    'Temas sensíveis: se uma criança revelar uma situação de perigo, ouvir com calma, não prometer segredo e seguir os procedimentos da escola.',
    'Sem respostas prontas: perguntar "O que pensas?" e "Porquê?" antes de dar a opinião do professor.',
    'Imagem e dados: pedir autorização às famílias para fotografias e vídeos.',
    'Agir a sério: sempre que possível, levar uma ideia da turma até ao fim.',
  ];
}
