import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-grupo',
  templateUrl: './grupo.html',
})
export class Grupo {
  // Ano que vem do endereço (vazio em /jogos/grupo)
  ano = input<string>();

  // Todos os jogos de grupo
  jogos: Jogo[] = [
    {
      nome: 'Tração à corda',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Uma corda grossa, um lenço e giz',
      objetivo:
        'Desenvolver a força e a cooperação, mostrando à criança que o esforço conjunto ajuda a equipa a alcançar um objetivo.',
      desenvolve: [
        'Força e equilíbrio',
        'Coordenação em grupo',
        'Atenção aos sinais',
        'União e persistência',
      ],
      passos: [
        'O professor ata o lenço no meio da corda e marca uma linha no chão, por baixo dele.',
        'Faz outra marca a 1 metro de cada lado.',
        'Cada equipa segura um lado da corda.',
        'Ao sinal, todos puxam. Ganha a ronda quem trouxer o lenço até à sua marca.',
        'Vence quem ganhar 2 de 3 rondas.',
      ],
      professor:
        'Equilibra as equipas e dá os sinais de começar e parar. Ninguém enrola a corda na mão ou no corpo, nem a larga de repente.',
    },
    {
      nome: 'Corrida da bola',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: '2 bolas',
      objetivo:
        'Desenvolver a coordenação motora e a agilidade, incentivando a criança a respeitar a sequência e a colaborar com o ritmo da equipa.',
      desenvolve: [
        'Coordenação entre olhos e mãos',
        'Agilidade',
        'Noção de ordem e direção (frente, trás, cima, baixo)',
        'Concentração e espera pela vez',
      ],
      passos: [
        'Cada equipa forma uma fila, com as crianças umas atrás das outras.',
        'A primeira passa a bola por cima da cabeça para a de trás, e assim até ao fim.',
        'A última corre com a bola até à frente da fila e recomeça.',
        'Se a bola cair, a criança apanha-a e continua do mesmo lugar.',
        'Vence a equipa em que a primeira criança voltar mais cedo à frente da fila.',
      ],
      professor:
        'Confirma se as equipas têm o mesmo número de crianças. Se sobrar uma, alguém da equipa mais pequena joga duas vezes.',
      tituloExemplos: 'Variações',
      exemplos: ['passar a bola por baixo das pernas', 'passar a bola pelo lado'],
    },
    {
      nome: 'Equipa desafia equipa',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Uma bola, uma corda e giz',
      objetivo:
        'Estimular a criatividade e a tomada de decisões em grupo, levando a criança a propor, planear e superar desafios com os colegas.',
      desenvolve: [
        'Criatividade e resolução de problemas',
        'Comunicação e liderança',
        'Equilíbrio e coordenação',
        'Respeito pelas ideias dos outros',
      ],
      passos: [
        'A equipa A inventa um desafio e fá-lo primeiro, para provar que é possível.',
        'A equipa B tenta repetir. Se conseguir, ganha 1 ponto.',
        'Depois, a equipa B cria o desafio para a equipa A.',
        'Após 4 desafios para cada lado, vence quem tiver mais pontos. Se houver empate, o professor cria um desafio final.',
      ],
      professor:
        'Aprova cada desafio antes, para que seja seguro e possível para todos, e marca os pontos.',
      tituloExemplos: 'Ideias de desafios',
      exemplos: [
        'ficar num pé só até contar 10',
        'passar a bola entre todos sem a deixar cair',
        'formar uma letra com o corpo de todos',
        'saltar por cima da corda no chão com os pés juntos',
        'fazer uma fila do mais baixo para o mais alto',
      ],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral para o plano de aula
  objetivoGeral =
    'Promover a cooperação, o desenvolvimento motor e a convivência através de desafios em equipa, ensinando a criança a respeitar regras e a lidar com a vitória e a derrota, com a mediação do professor.';

  // Dicas para o professor
  dicas = [
    'Ser o professor a formar as equipas, para ninguém ficar para o fim na escolha.',
    'Misturar os grupos a cada jogo, para não ganhar sempre a mesma equipa.',
    'Dar pontos extra pelo apoio, respeito e ajuda aos colegas.',
    'Terminar com um cumprimento entre as equipas: "Bom jogo!"',
  ];
}
