import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-jogos',
  styleUrl: './jogos.css',
  templateUrl: './jogos.html',
})
export class Jogos {
  // Ano que vem do endereço (vazio em /jogos)
  ano = input<string>();

  // Tipos de jogos que aparecem na página
  tipos = [
    {
      nome: 'Jogos de sala de aula',
      descricao: 'Para jogar dentro da sala.',
      link: 'sala-de-aula',
    },
    {
      nome: 'Jogos ao ar livre',
      descricao: 'Para o recreio e outros espaços abertos.',
      link: 'ar-livre',
    },
    { nome: 'Jogos de grupo', descricao: 'Para jogar em equipa.', link: 'grupo' },
    {
      nome: 'Jogos de tabuleiro',
      descricao: 'Para jogar à mesa, com peças ou dados.',
      link: 'tabuleiro',
    },
  ];

  // Objetivo geral e dicas que servem para todos os jogos de um ano
  notas = [
    {
      ano: '3',
      objetivoGeral:
        'Consolidar a leitura, a escrita, a multiplicação e o raciocínio lógico através de jogos, promovendo o movimento, a autonomia, a cooperação e o respeito pelas regras, com a mediação do professor.',
      dicas: [
        'Autonomia: deixar as crianças explicarem as regras e marcarem os pontos.',
        'Tempo: reservar 20 a 30 minutos. O xadrez pode continuar noutro dia.',
        'Dificuldade: começar pelas tabuadas do 2, 5 e 10 e depois avançar.',
        'Conversa final: perguntar "Que estratégia funcionou? O que fariam de maneira diferente?"',
      ],
    },
    {
      ano: '4',
      objetivoGeral:
        'Aprofundar a leitura, o cálculo e o pensamento estratégico através de jogos, promovendo a autonomia, a argumentação, a cooperação e o respeito pelas diferenças, com a mediação do professor.',
      dicas: [
        'Autoria: deixar os alunos criarem perguntas, cartões e variações das regras.',
        'Funções: em cada equipa, escolher quem lê, quem anota e quem controla o tempo.',
        'Tempo: reservar 25 a 35 minutos.',
        'Conflitos: incentivar o grupo a conversar e a resolver antes de o professor decidir.',
      ],
    },
  ];

  // Só as notas do ano escolhido
  notasDoAno = computed(() => this.notas.filter((nota) => nota.ano === this.ano()));
}
