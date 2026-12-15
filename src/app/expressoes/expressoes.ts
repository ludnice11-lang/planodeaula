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
    'Descobrir o corpo, a imaginação e o faz de conta',
    'Criar personagens e dar vida a tudo',
    'Contar histórias e criar mundos em grupo',
    'Construir cenas e personagens com profundidade',
    'Ser ator, autor e encenador: o teatro como linguagem',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver a expressão corporal, vocal e emocional através do teatro, da música e da mímica, promovendo a imaginação, a comunicação, a escuta, a cooperação, o conhecimento da cultura, a autoconfiança e o respeito pelo outro, com a mediação do professor.';

  dicas = [
    'Estrutura: aquecimento (5 minutos), atividade principal (20 a 30) e conversa final (5).',
    'Timidez: ninguém é obrigado a apresentar-se. A criança pode cuidar do som, do cenário ou da narração.',
    'Regra de ouro: rimos com o colega, nunca do colega.',
    'Avaliação: observar a participação e a evolução, não o "talento".',
    'Conversa final: perguntar "O que sentiste? O que foi mais difícil?"',
    'Sinal de silêncio: combinar um gesto ou som para parar a atividade, sem precisar de gritar.',
    'Espaço: afastar as mesas e marcar o palco com fita no chão.',
    'Baú do teatro: juntar chapéus, lenços, óculos sem lentes e caixas, com a ajuda das famílias.',
    'Público ativo: quem assiste diz uma coisa de que gostou e faz uma pergunta.',
    'Contacto físico: combinar limites e respeitar quem não quer ser tocado.',
    'Processo: dar mais valor à descoberta e ao ensaio do que à apresentação perfeita.',
  ];
}
