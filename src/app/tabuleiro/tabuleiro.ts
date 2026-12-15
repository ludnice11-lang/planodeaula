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
    // 1.º ano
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
      descricao: 'Os dois jogadores movem as peças na diagonal e tentam capturar as do adversário.',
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

    // 2.º ano
    {
      nome: 'Monopólio Júnior',
      ano: '2',
      organizacao: 'De 2 a 4 jogadores',
      material: 'Jogo Monopólio Júnior (tabuleiro, peões, dado, cartas e dinheiro)',
      descricao:
        'Os jogadores lançam o dado, andam pelo tabuleiro, compram lugares e recebem dinheiro de quem passa por eles.',
      objetivo:
        'Desenvolver o cálculo e a noção de valor do dinheiro através de situações de compra, pagamento e recebimento.',
      desenvolve: [
        'Matemática: adição, subtração e uso do dinheiro',
        'Português: leitura das cartas e dos nomes no tabuleiro',
        'Raciocínio lógico: decidir como usar o dinheiro',
        'Socioemocional: lidar com ganhos e perdas',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Escolher uma criança para ser o "banco" e trocar a cada ronda.',
        'Perguntar: "Quanto tinhas? Com quanto ficaste depois de pagar?"',
        'No fim, pedir para contar o dinheiro e pôr os totais por ordem.',
      ],
    },
    {
      nome: 'Dominó',
      ano: '2',
      organizacao: 'De 2 a 4 jogadores',
      material: 'Peças de dominó',
      descricao:
        'Os jogadores encaixam peças com quantidades iguais. Vence quem ficar sem peças primeiro.',
      objetivo:
        'Exercitar o reconhecimento de quantidades e a adição, estimulando a observação e a estratégia.',
      desenvolve: [
        'Matemática: reconhecimento de quantidades, soma e comparação',
        'Raciocínio lógico: escolher a melhor peça para jogar',
        'Atenção: observar as pontas e as jogadas dos colegas',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Pedir para somar os dois lados da peça antes de jogar.',
        'Perguntar: "Essa soma é par ou ímpar?"',
        'Para exercitar o português, fazer um dominó de papel que ligue figura e palavra.',
      ],
    },
    {
      nome: 'Quem é Quem?',
      ano: '2',
      organizacao: '2 jogadores ou 2 pares',
      material: 'Jogo Quem é Quem? (tabuleiros e cartas de personagens)',
      descricao:
        'Cada jogador tem uma personagem secreta. Com perguntas de "sim" ou "não", o outro elimina opções até descobrir quem é.',
      objetivo:
        'Desenvolver a linguagem oral e o pensamento dedutivo (chegar à resposta juntando pistas) através de perguntas e descrições.',
      desenvolve: [
        'Português: formular perguntas claras e usar adjetivos (palavras que dão características)',
        'Raciocínio lógico: eliminar opções e tirar conclusões',
        'Atenção: observar detalhes e semelhanças',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Pedir perguntas completas: "A tua personagem usa óculos?"',
        'Perguntar: "Que pergunta elimina mais personagens?"',
        'Depois do jogo, pedir 2 ou 3 frases escritas a descrever uma personagem.',
      ],
    },

    // 3.º ano
    {
      nome: 'Batalha Naval',
      ano: '3',
      organizacao: '2 jogadores',
      material: 'Papel quadriculado e lápis, ou o jogo de tabuleiro',
      descricao:
        'Cada jogador esconde navios numa grelha e tenta descobrir os do outro, dizendo posições como "B4".',
      objetivo: 'Desenvolver a localização no espaço através da leitura de coordenadas.',
      desenvolve: [
        'Matemática: coordenadas (letra e número que indicam um lugar), linhas e colunas',
        'Raciocínio lógico: usar os acertos para escolher a próxima jogada',
        'Atenção: registar cada tentativa',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Jogar em papel quadriculado, com uma grelha mais pequena, de 6 × 6.',
        'Perguntar: "Se acertaste em B4, onde pode estar o resto do navio?"',
      ],
    },
    {
      nome: 'Xadrez',
      ano: '3',
      organizacao: '2 jogadores',
      material: 'Tabuleiro e peças de xadrez',
      descricao:
        'Cada peça move-se de uma maneira, e o objetivo é dar xeque-mate, ou seja, atacar o rei sem que ele possa escapar.',
      objetivo:
        'Desenvolver o planeamento e a concentração, levando a criança a avaliar as consequências antes de agir.',
      desenvolve: [
        'Raciocínio lógico: planear e prever jogadas',
        'Matemática: noção de direção e de espaço',
        'Socioemocional: paciência e concentração',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Ensinar uma peça por aula e começar com um jogo só de peões.',
        'Perguntar: "O que é que o teu adversário pode fazer a seguir?"',
      ],
    },
    {
      nome: 'Cluedo Júnior',
      ano: '3',
      organizacao: 'O número de jogadores varia conforme a edição',
      material: 'Jogo Cluedo Júnior, papel e lápis',
      descricao: 'Os jogadores andam pelo tabuleiro e juntam pistas para resolver um mistério.',
      objetivo:
        'Desenvolver a interpretação e o pensamento dedutivo (chegar à resposta juntando pistas).',
      desenvolve: [
        'Português: leitura, interpretação e formulação de perguntas',
        'Raciocínio lógico: eliminar opções e tirar conclusões',
        'Organização: anotar as pistas',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Pedir para explicar a conclusão: "Como descobriste?"',
        'Depois, cada criança escreve um pequeno texto a contar o mistério.',
      ],
    },

    // 4.º ano
    {
      nome: 'Rummikub',
      ano: '4',
      organizacao: 'De 2 a 4 jogadores',
      material: 'Jogo Rummikub (peças numeradas e suportes)',
      descricao:
        'Os jogadores formam sequências da mesma cor ou grupos do mesmo número com cores diferentes.',
      objetivo: 'Desenvolver o pensamento flexível através de sequências e combinações numéricas.',
      desenvolve: [
        'Matemática: sequências, agrupamento e soma',
        'Raciocínio lógico: reorganizar as peças da mesa',
        'Atenção: descobrir novas combinações',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'No começo, jogar sem mexer nas peças da mesa.',
        'Perguntar: "Existe outra forma de usar essa peça?"',
      ],
    },
    {
      nome: 'Perfil Júnior',
      ano: '4',
      organizacao: 'Individual ou em equipas',
      material: 'Jogo Perfil Júnior ou cartas com pistas feitas pela turma',
      descricao: 'Os jogadores ouvem pistas e tentam descobrir a pessoa, o lugar ou a coisa.',
      objetivo: 'Desenvolver a interpretação e ampliar os conhecimentos gerais através de pistas.',
      desenvolve: [
        'Português: leitura e interpretação das pistas',
        'Conhecimentos gerais: História, Geografia e Ciências',
        'Raciocínio lógico: ligar informações',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Pedir à turma que crie cartas sobre a matéria, com 5 pistas, da mais difícil à mais fácil.',
        'Perguntar: "Que pista ajudou mais?"',
      ],
    },
    {
      nome: 'Mancala',
      ano: '4',
      organizacao: '2 jogadores',
      material: 'Tabuleiro de mancala, ou uma caixa de ovos, dois potes e feijões',
      descricao:
        'Jogo tradicional em que se distribuem sementes pelas casas, tentando juntar mais do que o adversário.',
      objetivo:
        'Desenvolver o cálculo mental e a antecipação de jogadas, valorizando as culturas africanas.',
      desenvolve: [
        'Matemática: contagem, distribuição e cálculo mental',
        'Raciocínio lógico: prever onde a última semente vai cair',
        'Cultura: conhecer um jogo muito presente em países africanos',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Montar o tabuleiro com uma caixa de ovos, dois potes e feijões.',
        'Há várias versões: combinar as regras antes.',
        'Perguntar: "Onde vai cair a última semente?"',
      ],
    },

    // 5.º ano
    {
      nome: 'Catan',
      ano: '5',
      organizacao: 'De 3 a 4 jogadores',
      material: 'Jogo Catan',
      descricao: 'Os jogadores juntam e trocam recursos para construir estradas e aldeias.',
      objetivo: 'Desenvolver o planeamento e a negociação, introduzindo a noção de probabilidade.',
      desenvolve: [
        'Matemática: noção de probabilidade (a possibilidade de algo acontecer)',
        'Raciocínio lógico: planear com poucos recursos',
        'Socioemocional: negociar e fazer trocas justas',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Lançar dois dados 30 vezes e anotar as somas. Com dois dados, o 7 é a soma com mais probabilidade de sair.',
        'Perguntar: "Porque é que essa troca é boa para os dois?"',
      ],
    },
    {
      nome: 'Ticket to Ride',
      ano: '5',
      organizacao: 'De 2 a 5 jogadores',
      material: 'Jogo Ticket to Ride e um mapa real',
      descricao:
        'Os jogadores juntam cartas para construir rotas de comboio entre cidades de um mapa.',
      objetivo: 'Desenvolver a leitura de mapas e o planeamento de percursos.',
      desenvolve: [
        'Geografia: leitura de mapas e localização de cidades',
        'Matemática: contagem e soma de pontos',
        'Raciocínio lógico: escolher rotas e ter um plano B',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Procurar as cidades do jogo num mapa real.',
        'Cada criança pesquisa uma cidade e apresenta 3 curiosidades.',
      ],
    },
    {
      nome: 'Código Secreto (Codenames)',
      ano: '5',
      organizacao: 'Em equipas, a partir de 4 jogadores',
      material: 'Jogo Código Secreto ou cartões com palavras da matéria',
      descricao:
        'Em equipas, um jogador dá uma pista de uma só palavra para ligar várias palavras da mesa.',
      objetivo: 'Ampliar o vocabulário e a capacidade de relacionar significados.',
      desenvolve: [
        'Português: vocabulário, sinónimos e sentidos das palavras',
        'Raciocínio lógico: encontrar ligações entre ideias',
        'Trabalho em equipa: discutir antes de decidir',
      ],
      tituloExemplos: 'Dicas para trabalhar',
      exemplos: [
        'Fazer uma versão com palavras da matéria, adequadas à idade.',
        'Perguntar: "Que ligação viste entre essas palavras?"',
      ],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral e dicas de cada ano
  notas = [
    {
      ano: '1',
      objetivoGeral:
        'Favorecer a aprendizagem da matemática, do português e do raciocínio lógico através de jogos de tabuleiro, estimulando a concentração, o respeito pelas regras e a convivência, com a mediação do professor.',
      dicas: [
        'Fazer estações: dividir a turma em grupos, um jogo por mesa, e trocar a cada 15 ou 20 minutos.',
        'Explicar aos poucos: fazer antes uma ronda de demonstração.',
        'Observar e anotar: ver quem conta, lê ou planeia com facilidade e quem precisa de apoio.',
      ],
    },
    {
      ano: '2',
      objetivoGeral:
        'Fortalecer o cálculo, a linguagem e o raciocínio lógico através de jogos de tabuleiro, estimulando a concentração, a tomada de decisões e o respeito pelas regras, com a mediação do professor.',
      dicas: [
        'Fazer estações: um jogo por mesa, com troca a cada 20 minutos.',
        'Controlar o tempo: o Monopólio pode demorar. No fim do tempo, vence quem tiver mais dinheiro.',
        'Escolher ajudantes: quem já conhece o jogo ensina os colegas.',
        'Registar: cada criança escreve uma frase sobre o que aprendeu ou que estratégia usou.',
      ],
    },
  ];

  // Só as notas do ano escolhido, ou todas se não houver ano
  notasDoAno = computed(() => this.notas.filter((nota) => !this.ano() || nota.ano === this.ano()));
}
