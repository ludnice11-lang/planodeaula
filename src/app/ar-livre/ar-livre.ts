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
    // 1.º ano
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

    // 2.º ano
    {
      nome: 'Macaca das contas',
      ano: '2',
      organizacao: 'Grupos de 4 ou 5',
      material: 'Giz e uma pedrinha por grupo',
      objetivo:
        'Desenvolver o equilíbrio e a coordenação motora, exercitando o cálculo mental em movimento.',
      desenvolve: [
        'Equilíbrio e motricidade global (movimentos do corpo todo)',
        'Adição e subtração',
        'Noção de espaço',
        'Espera pela vez',
      ],
      passos: [
        'O professor desenha no chão uma macaca com casas de 1 a 10.',
        'A criança atira a pedrinha para uma casa e salta até ao fim, sem pisar a casa da pedrinha.',
        'Na volta, apanha a pedrinha e diz uma conta com aquele número. Se calhou no 6, pode ser "6 + 2 = 8".',
        'O grupo confirma a resposta, e vai o seguinte.',
        'Quem errar a conta pode pedir ajuda a um colega.',
      ],
      professor:
        'Desenha uma macaca por grupo, para ninguém esperar muito, e varia o desafio: somar 10, tirar 1 ou dizer o dobro.',
    },
    {
      nome: 'Caça ao tesouro',
      ano: '2',
      organizacao: 'Equipas de 4 ou 5',
      material:
        'Pistas escritas em papel e um "tesouro", como autocolantes ou um livro para a turma',
      objetivo:
        'Exercitar a leitura e a interpretação de texto, incentivando a criança a resolver problemas em grupo.',
      desenvolve: [
        'Leitura e interpretação',
        'Raciocínio lógico',
        'Orientação no espaço',
        'Cooperação e comunicação',
      ],
      passos: [
        'Antes do jogo, o professor esconde as pistas pelo recreio.',
        'Cada equipa recebe a primeira pista, lê-a e descobre o lugar.',
        'Lá, encontra a pista seguinte.',
        'Em cada pista, é outra criança a ler.',
        'A última leva ao tesouro, que é dividido entre todos.',
      ],
      professor:
        'Usa uma cor de pista por equipa, muda a ordem dos lugares e combina os limites do espaço.',
      tituloExemplos: 'Pistas',
      exemplos: [
        '"Tenho folhas, mas não sou caderno." (árvore)',
        '"Em mim descansas, mas não sou cama." (banco)',
        '"De mim sai água para matar a sede." (bebedouro)',
        '"Abro e fecho para tu passares." (portão ou porta)',
      ],
    },
    {
      nome: 'Apanhada em corrente',
      ano: '2',
      organizacao: 'Todos juntos',
      material: 'Giz ou cones para marcar o espaço',
      objetivo:
        'Desenvolver a agilidade e a cooperação, levando a criança a ajustar os seus movimentos aos dos colegas.',
      desenvolve: [
        'Agilidade e resistência',
        'Coordenação em grupo',
        'Planeamento de estratégias',
        'Respeito pelas regras e pelo corpo do outro',
      ],
      passos: [
        'Uma criança começa a apanhar.',
        'Quem for apanhado dá-lhe a mão, e os dois correm juntos.',
        'A corrente cresce com cada criança apanhada.',
        'Quando chegar a 4 crianças, divide-se em dois pares.',
        'O jogo termina quando todos fizerem parte de uma corrente.',
      ],
      professor:
        'Escolhe um espaço plano e sem obstáculos e lembra: não puxar, não empurrar e não largar as mãos de repente.',
    },

    // 3.º ano
    {
      nome: 'Corda da tabuada',
      ano: '3',
      organizacao: 'Grupos de 5 ou 6',
      material: 'Uma corda grande por grupo',
      objetivo: 'Desenvolver o ritmo e a coordenação, reforçando as sequências da tabuada.',
      desenvolve: ['Coordenação, ritmo e resistência', 'Contagem em sequência', 'Cooperação'],
      passos: [
        'Duas crianças dão à corda, e uma salta.',
        'A cada salto, o grupo conta de 2 em 2: "2, 4, 6, 8..."',
        'Se a corda parar, troca quem salta.',
        'Na ronda seguinte, contam de 3 em 3, de 5 em 5 ou de 10 em 10.',
      ],
      professor:
        'Vai trocando quem dá à corda e deixa a corda parada no chão para quem ainda não consegue saltar.',
    },
    {
      nome: 'Coelhinho, sai da toca',
      ano: '3',
      organizacao: 'Todos juntos',
      material: 'Nenhum',
      objetivo: 'Desenvolver a agilidade, a atenção e a noção de espaço numa brincadeira coletiva.',
      desenvolve: ['Agilidade e reação rápida', 'Atenção às ordens', 'Convivência'],
      passos: [
        'Formam-se trios: duas crianças de mãos dadas são a "toca", e a terceira, lá dentro, é o "coelho".',
        'Uma ou duas crianças ficam sem toca.',
        'Ao ouvir "Coelhinho, sai da toca!", todos os coelhos trocam de toca, e quem está sem toca tenta entrar numa.',
        'Com "Toca!", só as tocas mudam de lugar.',
        'Quem sobrar dá a próxima ordem.',
      ],
      professor: 'Troca os papéis, para todos serem coelho e toca.',
    },
    {
      nome: 'Detetives da natureza',
      ano: '3',
      organizacao: 'Pares ou trios',
      material: 'Uma lista, lápis e papel',
      objetivo:
        'Estimular a curiosidade científica através da observação e do registo do ambiente.',
      desenvolve: [
        'Observação e comparação',
        'Registo por escrito e desenho',
        'Cuidado com a natureza',
      ],
      passos: [
        'Cada grupo recebe uma lista do que deve observar.',
        'Tem 10 minutos para encontrar, desenhar ou anotar.',
        'No fim, cada grupo apresenta a descoberta mais interessante.',
      ],
      professor: 'Orienta para observar sem arrancar plantas nem tocar em animais.',
      tituloExemplos: 'Lista',
      exemplos: [
        'duas folhas de formatos diferentes',
        'um inseto',
        'uma sombra',
        'algo que já foi vivo',
        'algo feito pelo ser humano',
      ],
    },

    // 4.º ano
    {
      nome: 'Mapa do recreio',
      ano: '4',
      organizacao: 'Grupos de 3 ou 4',
      material: 'Papel, lápis e um objeto pequeno por grupo',
      objetivo: 'Desenvolver a orientação no espaço através da criação e da leitura de mapas.',
      desenvolve: ['Leitura de mapas e legendas', 'Noção de distância e direção', 'Cooperação'],
      passos: [
        'Cada grupo desenha um mapa do recreio, com legenda.',
        'Esconde o objeto e marca o lugar com um X.',
        'Os grupos trocam os mapas e procuram os objetos.',
        'No fim, contam o que ajudou ou confundiu no mapa.',
      ],
      professor: 'Define os limites e ensina os pontos cardeais (norte, sul, este e oeste).',
    },
    {
      nome: 'Mãe da rua',
      ano: '4',
      organizacao: 'Todos juntos',
      material: 'Giz',
      objetivo: 'Desenvolver o equilíbrio, a agilidade e a tomada de decisão em movimento.',
      desenvolve: ['Equilíbrio e força nas pernas', 'Agilidade', 'Respeito pelas regras'],
      passos: [
        'O professor marca dois "passeios", com uma "rua" no meio.',
        'Uma criança é a "mãe da rua" e fica no meio.',
        'As outras atravessam a saltar ao pé-coxinho, e a mãe tenta tocar-lhes, também ao pé-coxinho.',
        'Quem for tocado passa a ajudar na rua.',
        'O último a ser apanhado começa a ronda seguinte.',
      ],
      professor: 'Permite trocar de pé e escolhe um piso plano.',
    },
    {
      nome: 'Jogo do elástico',
      ano: '4',
      organizacao: 'Grupos de 4 ou 5',
      material: 'Um elástico de uns 4 metros por grupo, com as pontas atadas',
      objetivo:
        'Desenvolver a coordenação e a memória de sequências, valorizando uma brincadeira tradicional.',
      desenvolve: ['Coordenação e ritmo', 'Memória', 'Criatividade e persistência'],
      passos: [
        'Duas crianças esticam o elástico com os tornozelos.',
        'Uma terceira faz a sequência: dentro, fora, em cima, fora.',
        'Se acertar, o elástico sobe um pouco, no máximo até aos joelhos.',
        'Se errar, passa a vez.',
        'Depois, cada grupo cria uma sequência e ensina-a a outro.',
      ],
      professor: 'Vai trocando quem segura o elástico e incentiva todos a participar.',
    },

    // 5.º ano
    {
      nome: 'Rouba a cauda',
      ano: '5',
      organizacao: 'Todos juntos',
      material: 'Uma tira de tecido por criança e giz',
      objetivo: 'Desenvolver a agilidade e a atenção, combinando ataque e defesa.',
      desenvolve: ['Velocidade e mudança de direção', 'Perceção do espaço', 'Autocontrolo'],
      passos: [
        'Cada criança prende a tira na parte de trás da cintura, como uma cauda.',
        'Ao sinal, todos tentam apanhar as tiras dos outros e proteger a sua.',
        'Não vale segurar a própria tira nem agarrar os colegas.',
        'Quem perder a tira continua a jogar e pode apanhar outras.',
        'Após 3 minutos, cada um conta as tiras que apanhou.',
      ],
      professor: 'Marca o espaço e confirma se as tiras se soltam com facilidade.',
    },
    {
      nome: 'Golfe com disco',
      ano: '5',
      organizacao: 'Grupos de 3 ou 4',
      material: 'Um disco macio por grupo e arcos ou caixas',
      objetivo: 'Desenvolver a pontaria e o controlo do movimento, com registo de resultados.',
      desenvolve: [
        'Precisão e controlo da força',
        'Soma e comparação de resultados',
        'Honestidade ao marcar pontos',
      ],
      passos: [
        'O professor espalha 5 alvos pelo recreio e numera-os.',
        'Cada criança lança o disco em direção ao alvo.',
        'O lançamento seguinte é feito de onde o disco caiu.',
        'O grupo anota quantos lançamentos foram precisos em cada alvo.',
        'Vence quem terminar com o menor total.',
      ],
      professor:
        'Faz cada grupo começar num alvo diferente e só permite lançar com o caminho livre.',
    },
    {
      nome: 'Medidores do recreio',
      ano: '5',
      organizacao: 'Grupos de 3 ou 4',
      material: 'Fita métrica, papel e lápis',
      objetivo: 'Compreender as medidas de comprimento através da estimativa e da medição real.',
      desenvolve: ['Estimativa e medição', 'Conversão de unidades', 'Números decimais'],
      passos: [
        'O professor indica algo para medir, como o comprimento de um banco.',
        'Cada grupo anota uma estimativa (um palpite pensado).',
        'Depois, mede e calcula a diferença.',
        'O palpite mais próximo ganha 1 ponto.',
        'No fim, cada grupo propõe um objeto para os outros medirem.',
      ],
      professor: 'Pede o resultado em metros e em centímetros.',
      tituloExemplos: 'Outras medidas',
      exemplos: ['largura do portão', 'volta de uma árvore', 'distância de 10 passos'],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral e dicas de cada ano
  notas = [
    {
      ano: '1',
      objetivoGeral:
        'Promover o desenvolvimento físico, social e emocional das crianças através de brincadeiras ao ar livre, estimulando o movimento, a criatividade, a cooperação e o respeito pelas regras, com a mediação do professor.',
      dicas: [
        'Espaço: ver antes se há buracos, pedras ou piso molhado.',
        'Tempo: jogar 10 a 15 minutos e deixar tempo para o lanche e o descanso.',
        'Sol: preferir a sombra e fazer pausas para beber água.',
        'Participação: convidar todos, mas deixar entrar e sair quem quiser, porque o recreio também é um momento livre.',
      ],
    },
    {
      ano: '2',
      objetivoGeral:
        'Promover o desenvolvimento físico, social e cognitivo (do pensamento) através de brincadeiras ao ar livre, unindo movimento, leitura, matemática e cooperação, com a mediação do professor.',
      dicas: [
        'Tempo: a macaca e a apanhada cabem em 10 a 15 minutos. Para a caça ao tesouro, reservar uns 20 a 30.',
        'Autonomia: depois de ensinar, deixar as crianças organizarem a macaca sozinhas.',
        'Cuidados: preferir a sombra, fazer pausas para beber água e verificar o piso antes.',
        'Inclusão: adaptar quando for preciso, trocando o salto por passos ou a corrida por caminhada rápida.',
      ],
    },
  ];

  // Só as notas do ano escolhido, ou todas se não houver ano
  notasDoAno = computed(() => this.notas.filter((nota) => !this.ano() || nota.ano === this.ano()));
}
