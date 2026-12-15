import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-expressoes',
  templateUrl: './expressoes.html',
})
export class Expressoes {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Descobrir o corpo e a imaginação',
    'Criar personagens',
    'Contar histórias em grupo',
    'Construir cenas',
    'Ser ator, autor e encenador',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver a expressão corporal, vocal e emocional através do teatro, da música e da mímica, estimulando a criatividade, a comunicação, a autoconfiança e o respeito pelo outro, com a mediação do professor.';

  dicas = [
    'Estrutura: aquecimento (5 minutos), atividade principal (20 a 30) e conversa final (5).',
    'Timidez: ninguém é obrigado a apresentar-se. A criança pode cuidar do som, do cenário ou da narração.',
    'Regra de ouro: rimos com o colega, nunca do colega.',
    'Avaliação: observar a participação e a evolução, não o "talento".',
    'Conversa final: perguntar "O que sentiste? O que foi mais difícil?"',
  ];
}
