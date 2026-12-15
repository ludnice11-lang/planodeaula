import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-ar-livre',
  templateUrl: './ar-livre.html',
})
export class ArLivre {
  // Ano que vem do endereço (vazio em /jogos/ar-livre)
  ano = input<string>();

  // Todos os jogos ao ar livre
  jogos: Jogo[] = [
    {
      nome: 'Cores no jardim',
      ano: '1',
      organizacao: 'Todos juntos',
      material: 'Nenhum',
      objetivo:
        'Estimular a observação e a exploração do ambiente, levando a criança a reconhecer cores, formas, tamanhos e texturas.',
      desenvolve: [
        'Perceção visual e tátil (através do olhar e do toque)',
        'Atenção e agilidade',
        'Vocabulário e expressão oral',
        'Classificação (agrupar por características)',
      ],
      passos: [
        'As crianças ficam juntas à volta do professor.',
        'O professor diz: "Toquem em algo... verde!"',
        'Todas procuram e tocam em algo dessa cor, como uma folha, um banco ou a roupa.',
        'O professor pergunta a 2 ou 3 crianças: "O que encontraste?"',
        'Depois, uma criança escolhe a próxima ordem.',
      ],
      professor: 'Combina até onde podem ir e o que não devem tocar.',
      tituloExemplos: 'Outras ordens',
      exemplos: [
        'algo redondo',
        'algo áspero',
        'algo liso',
        'algo mais pequeno do que a tua mão',
        'algo que começa com a letra P',
      ],
    },
    {
      nome: 'Travessia do rio',
      ano: '1',
      organizacao: 'Duas equipas',
      material: 'Giz ou corda e 4 folhas de jornal ou arcos',
      objetivo:
        'Desenvolver o equilíbrio e o planeamento dos movimentos, fortalecendo a cooperação para alcançar um objetivo comum.',
      desenvolve: [
        'Equilíbrio e motricidade global (movimentos do corpo todo)',
        'Noção de espaço e distância',
        'Resolução de problemas',
        'Paciência e trabalho em equipa',
      ],
      passos: [
        'O professor marca duas linhas no chão, a uns 4 metros uma da outra. O espaço entre elas é o "rio".',
        'Cada equipa recebe 2 "pedras" (as folhas ou os arcos).',
        'Uma criança de cada equipa atravessa pisando só as pedras: pisa uma, coloca a outra à frente e avança.',
        'Se pisar a "água", volta para a última pedra e continua.',
        'Ao chegar, devolve as pedras à equipa, e vai o seguinte.',
        'O jogo termina quando todos atravessarem.',
      ],
      professor:
        'Incentiva as equipas a apoiar os colegas e ajuda quem tiver dificuldade. Em piso liso, usa desenhos a giz, porque o jornal escorrega.',
    },
    {
      nome: 'Estátua dos bichos',
      ano: '1',
      organizacao: 'Todos juntos',
      material: 'Música ou palmas',
      objetivo:
        'Desenvolver a expressão corporal e o autocontrolo, incentivando a criança a representar animais com o corpo, os gestos e os sons.',
      desenvolve: [
        'Expressão corporal e criatividade',
        'Atenção e escuta',
        'Autocontrolo (parar na altura certa)',
        'Ritmo e equilíbrio',
      ],
      passos: [
        'Enquanto a música toca, as crianças dançam pelo espaço.',
        'O professor para a música e diz um animal: "Sapo!"',
        'Todas se transformam numa estátua desse bicho.',
        'O professor "acorda" uma criança com um toque no ombro, e ela faz o som ou o movimento do animal.',
        'A música volta. Ninguém é eliminado.',
      ],
      professor: 'Controla a música e deixa as crianças sugerirem animais.',
      tituloExemplos: 'Animais',
      exemplos: ['sapo', 'gato', 'elefante', 'macaco', 'borboleta', 'leão', 'pinguim', 'cobra'],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral para o plano de aula
  objetivoGeral =
    'Promover o desenvolvimento físico, social e emocional das crianças através de brincadeiras ao ar livre, estimulando o movimento, a criatividade, a cooperação e o respeito pelas regras, com a mediação do professor.';

  // Dicas para o professor
  dicas = [
    'Espaço: ver antes se há buracos, pedras ou piso molhado.',
    'Tempo: jogar 10 a 15 minutos e deixar tempo para o lanche e o descanso.',
    'Sol: preferir a sombra e fazer pausas para beber água.',
    'Participação: convidar todos, mas deixar entrar e sair quem quiser, porque o recreio também é um momento livre.',
  ];
}
