import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-tabuleiro',
  templateUrl: './tabuleiro.html',
})
export class Tabuleiro {
  // Ano que vem do endereço (vazio em /jogos/tabuleiro)
  ano = input<string>();

  // Todos os jogos de tabuleiro
  jogos: Jogo[] = [
    {
      nome: 'Ludo',
      ano: '1',
      organizacao: 'De 2 a 4 jogadores',
      material: 'Tabuleiro de ludo, peões e dado',
      descricao: 'Cada jogador lança o dado e anda com os peões até à chegada.',
      objetivo:
        'Desenvolver a noção de número e quantidade através da contagem e de pequenos cálculos.',
      desenvolve: [
        'Matemática: contagem, reconhecimento dos números e das quantidades do dado',
        'Raciocínio lógico: escolher que peão mover',
        'Socioemocional: esperar pela vez e lidar com a frustração de voltar ao início',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Pedir para contar em voz alta, uma casa por número.',
        'Perguntar: "Quantas casas faltam para chegar?"',
        'Usar dois dados, para a criança somar antes de andar.',
      ],
    },
    {
      nome: 'Palavras cruzadas (tipo Scrabble)',
      ano: '1',
      organizacao: 'De 2 a 4 jogadores',
      material: 'Tabuleiro e peças com letras, de preferência a versão júnior',
      descricao: 'Os jogadores formam palavras no tabuleiro com peças de letras.',
      objetivo:
        'Apoiar a aprendizagem da leitura e da escrita, levando a criança a relacionar letras e sons para formar e ler palavras.',
      desenvolve: [
        'Iniciação à leitura: reconhecimento das letras, dos seus sons e das sílabas',
        'Português: leitura, escrita e vocabulário',
        'Matemática: soma dos pontos',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Começar com palavras curtas: SOL, BOLA, GATO.',
        'Deixar jogar a pares e consultar uma lista de palavras com figuras.',
        'Pedir para ler a palavra, bater uma palma por sílaba e criar uma frase com ela.',
      ],
    },
    {
      nome: 'Damas',
      ano: '1',
      organizacao: '2 jogadores',
      material: 'Tabuleiro e peças de damas',
      descricao:
        'Os dois jogadores movem as peças na diagonal e tentam capturar as do adversário.',
      objetivo:
        'Desenvolver o raciocínio lógico e o planeamento, incentivando a criança a pensar nas consequências de cada jogada.',
      desenvolve: [
        'Raciocínio lógico: planear e prever a jogada do outro',
        'Matemática: noção de espaço, diagonal e comparação de quantidades',
        'Concentração: pensar antes de agir',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Começar com menos peças e sem a regra da dama.',
        'Perguntar: "Se moveres essa peça, o que pode acontecer?"',
        'A meio do jogo, perguntar: "Quem tem mais peças? Quantas a mais?"',
      ],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral para o plano de aula
  objetivoGeral =
    'Favorecer a aprendizagem da matemática, do português e do raciocínio lógico através de jogos de tabuleiro, estimulando a concentração, o respeito pelas regras e a convivência, com a mediação do professor.';

  // Dicas para o professor
  dicas = [
    'Fazer estações: dividir a turma em grupos, um jogo por mesa, e trocar a cada 15 ou 20 minutos.',
    'Explicar aos poucos: fazer antes uma ronda de demonstração.',
    'Observar e anotar: ver quem conta, lê ou planeia com facilidade e quem precisa de apoio.',
  ];
}
