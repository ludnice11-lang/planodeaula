import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-sala-de-aula',
  templateUrl: './sala-de-aula.html',
})
export class SalaDeAula {
  // Ano que vem do endereço (vazio em /jogos/sala-de-aula)
  ano = input<string>();

  // Todos os jogos de sala de aula
  jogos: Jogo[] = [
    // 1.º ano
    {
      nome: 'Que bicho sou eu?',
      ano: '1',
      organizacao: 'Em círculo',
      material: 'Desenhos ou figuras de animais',
      objetivo:
        'Desenvolver a linguagem oral e o raciocínio lógico, levando a criança a descrever características dos animais e a relacionar informações para chegar a uma resposta.',
      desenvolve: [
        'Expressão oral e vocabulário',
        'Escuta atenta',
        'Memória e associação de ideias',
        'Conhecimento sobre os animais (onde vivem, sons, tamanho)',
        'Respeito pela vez de falar',
      ],
      passos: [
        'Uma criança senta-se no centro, de costas para o quadro.',
        'O professor cola a figura de um animal no quadro, e só a turma a vê.',
        'Os colegas põem a mão no ar e cada um dá uma pista: "Vive na água", "É grande".',
        'A criança tem 3 tentativas para adivinhar. Depois, troca com um colega.',
      ],
      professor: 'Escolhe quem fala e ajuda com perguntas, como "Que som faz?".',
      tituloExemplos: 'Figuras',
      exemplos: [
        'gato',
        'cão',
        'vaca',
        'leão',
        'peixe',
        'sapo',
        'elefante',
        'macaco',
        'galinha',
        'borboleta',
      ],
    },
    {
      nome: 'Desenha e adivinha',
      ano: '1',
      organizacao: 'Duas equipas',
      material: 'Quadro e giz ou marcador',
      objetivo:
        'Estimular a criatividade e a comunicação através do desenho, apoiando a aprendizagem da leitura e da escrita com a leitura em conjunto das palavras e a divisão em sílabas.',
      desenvolve: [
        'Motricidade fina (movimentos pequenos e precisos das mãos)',
        'Criatividade e imaginação',
        'Consciência fonológica (perceber os sons e as sílabas das palavras)',
        'Relação entre imagem, fala e escrita',
        'Trabalho em equipa e cooperação',
      ],
      passos: [
        'O professor diz uma palavra ao ouvido de uma criança.',
        'Ela desenha no quadro, sem falar.',
        'A equipa dela tenta adivinhar em cerca de 1 minuto. Se não conseguir, tenta a outra equipa.',
        'Cada acerto vale uma estrela no quadro.',
        'No fim, o professor escreve a palavra, e todos leem juntos e batem uma palma por cada sílaba: BO-LA.',
      ],
      tituloExemplos: 'Palavras',
      exemplos: [
        'bola',
        'casa',
        'sol',
        'gato',
        'flor',
        'peixe',
        'bolo',
        'lua',
        'pato',
        'uva',
        'árvore',
        'barco',
      ],
    },
    {
      nome: 'Verdade ou mentira?',
      ano: '1',
      organizacao: 'Em círculo',
      material: 'Nenhum',
      objetivo:
        'Desenvolver o pensamento crítico e a argumentação, incentivando a criança a analisar uma informação, tomar uma decisão e explicar a sua resposta.',
      desenvolve: [
        'Atenção e compreensão oral',
        'Raciocínio lógico',
        'Argumentação (explicar o porquê da resposta)',
        'Revisão de conhecimentos de Estudo do Meio, de Matemática e do dia a dia',
        'Autoconfiança para falar em público e respeito pela opinião dos colegas',
      ],
      passos: [
        'O professor diz uma frase.',
        'Se for verdade, as crianças põem o polegar para cima. Se for mentira, põem o polegar para baixo.',
        'Uma criança explica a resposta.',
        'Depois de algumas rondas, quem quiser inventa uma frase para a turma.',
      ],
      tituloExemplos: 'Frases',
      exemplos: [
        'O peixe vive na água. (verdade)',
        'A vaca põe ovos. (mentira)',
        'O gelo é quente. (mentira)',
        'A semana tem 7 dias. (verdade)',
        'O cão tem 4 patas. (verdade)',
        '2 + 2 é igual a 5. (mentira)',
      ],
    },

    // 2.º ano
    {
      nome: 'Forca do foguetão',
      ano: '2',
      organizacao: 'Duas equipas',
      material: 'Quadro e giz ou marcador',
      objetivo:
        'Consolidar a aprendizagem da leitura e da escrita, levando a criança a relacionar letras e sons e a refletir sobre a escrita das palavras.',
      desenvolve: [
        'Leitura e ortografia (escrita correta)',
        'Vocabulário',
        'Raciocínio lógico',
        'Trabalho em equipa',
      ],
      passos: [
        'O professor pensa numa palavra e faz um tracinho para cada letra.',
        'As equipas jogam à vez e dizem uma letra de cada vez.',
        'Se a letra existir, o professor escreve-a no lugar. Se não, desenha uma parte do foguetão.',
        'A equipa pode tentar adivinhar a palavra na sua vez. Cada acerto vale 1 ponto.',
        'Se o foguetão ficar completo (6 partes), ele "descola" e ninguém pontua.',
      ],
      professor: 'Dá uma pista sobre o tema e, no fim, pede uma frase com a palavra.',
      tituloExemplos: 'Palavras',
      exemplos: ['escola', 'cavalo', 'chuva', 'janela', 'coelho', 'abelha', 'galinha', 'planeta'],
    },
    {
      nome: 'Bingo da matemática',
      ano: '2',
      organizacao: 'Individual ou a pares',
      material: 'Papel, lápis e contas preparadas pelo professor',
      objetivo:
        'Exercitar a adição e a subtração, incentivando o cálculo mental e diferentes formas de resolver.',
      desenvolve: [
        'Cálculo mental',
        'Reconhecimento dos números',
        'Atenção e concentração',
        'Autonomia',
      ],
      passos: [
        'Cada criança desenha um cartão com 6 espaços e escreve 6 números diferentes, de 1 a 20.',
        'O professor tira uma conta à sorte e escreve-a no quadro, como 8 + 5.',
        'As crianças resolvem e marcam o resultado, se o tiverem.',
        'Quem completar o cartão diz "Bingo!", e a turma confirma em conjunto.',
      ],
      professor:
        'Prepara uma conta para cada resultado de 1 a 20, sem repetir, e pergunta: "Como pensaste?"',
      tituloExemplos: 'Contas',
      exemplos: ['6 + 6', '9 + 4', '10 + 7', '15 − 5', '12 − 4', '20 − 2'],
    },
    {
      nome: 'História maluca',
      ano: '2',
      organizacao: 'Em círculo',
      material: 'Papéis com palavras e um saquinho',
      objetivo:
        'Desenvolver a leitura, a oralidade e a produção de texto, levando a criança a criar uma narrativa com princípio, meio e fim.',
      desenvolve: [
        'Criatividade e imaginação',
        'Leitura em voz alta e expressão oral',
        'Escuta e memória',
        'Sequência de ideias',
      ],
      passos: [
        'Com as cadeiras em círculo, o professor começa: "Era uma vez um dragão que tinha medo de..."',
        'Uma criança tira uma palavra à sorte, lê-a em voz alta e continua a história com ela.',
        'O saquinho passa para o seguinte, até todos participarem.',
        'A última criança inventa o final.',
        'Depois, cada uma desenha a parte preferida e escreve uma frase sobre ela.',
      ],
      professor: 'Relembra a história quando for preciso e ajuda com perguntas quem bloquear.',
      tituloExemplos: 'Palavras',
      exemplos: [
        'castelo',
        'gelado',
        'chave',
        'tempestade',
        'robô',
        'floresta',
        'sapato',
        'segredo',
      ],
    },

    // 3.º ano
    {
      nome: 'Stop',
      ano: '3',
      organizacao: 'Individual ou a pares',
      material: 'Papel, lápis e quadro',
      objetivo: 'Ampliar o vocabulário e reforçar a escrita correta das palavras.',
      desenvolve: [
        'Ortografia e vocabulário',
        'Classificação por categorias',
        'Memória e rapidez de pensamento',
      ],
      passos: [
        'Cada criança faz uma tabela com 5 colunas: nome, animal, fruta ou comida, objeto e lugar.',
        'O professor tira uma letra à sorte.',
        'Todos escrevem uma palavra por coluna com essa letra.',
        'Quem terminar diz "Stop!", e os outros têm mais 10 segundos.',
        'Uma palavra única vale 10 pontos. Uma repetida vale 5.',
      ],
      professor: 'Evita letras difíceis (K, W, X, Y) e corrige a ortografia no quadro.',
    },
    {
      nome: 'Eu tenho, quem tem?',
      ano: '3',
      organizacao: 'Em círculo',
      material: 'Um cartão por criança, com um número e uma pergunta',
      objetivo: 'Exercitar a multiplicação e o cálculo mental de forma coletiva.',
      desenvolve: ['Tabuada', 'Atenção e escuta', 'Leitura em voz alta', 'Cooperação'],
      passos: [
        'Uma criança lê o seu cartão: "Eu tenho 12. Quem tem 3 × 5?"',
        'Quem tem o resultado responde: "Eu tenho 15. Quem tem 2 × 4?"',
        'O jogo continua até voltar à primeira criança.',
        'Na segunda ronda, a turma tenta bater o próprio tempo.',
      ],
      professor:
        'Prepara os cartões em sequência, sem repetir resultados. A última pergunta deve levar ao primeiro cartão.',
    },
    {
      nome: 'Debate divertido',
      ano: '3',
      organizacao: 'Turma dividida ao meio',
      material: 'Quadro',
      objetivo:
        'Desenvolver a argumentação oral, levando a criança a defender ideias e a considerar outros pontos de vista.',
      desenvolve: ['Expressão oral e argumentação', 'Escuta e respeito', 'Organização de ideias'],
      passos: [
        'O professor propõe um tema: "O que é melhor: praia ou campo?"',
        'Cada metade defende um lado e tem 3 minutos para pensar nos motivos.',
        'As equipas falam à vez, com uma criança a falar de cada vez.',
        'Cada motivo bem explicado vale 1 ponto.',
        'Depois, as equipas trocam de lado.',
      ],
      professor: 'Controla o tempo, anota os motivos e garante o respeito.',
      tituloExemplos: 'Outros temas',
      exemplos: ['gato ou cão', 'livro ou filme', 'verão ou inverno'],
    },

    // 4.º ano
    {
      nome: 'Número secreto',
      ano: '4',
      organizacao: 'Duas equipas',
      material: 'Quadro e papel',
      objetivo:
        'Aprofundar o conhecimento dos números, usando comparação, múltiplos e valor de cada algarismo.',
      desenvolve: [
        'Raciocínio lógico',
        'Noção de par, ímpar e múltiplo',
        'Formulação de perguntas',
      ],
      passos: [
        'O professor escreve em segredo um número de 1 a 1000.',
        'As equipas fazem, à vez, perguntas de "sim" ou "não": "É maior do que 500?", "É par?", "É múltiplo de 5?"',
        'O professor anota as pistas no quadro.',
        'Na sua vez, a equipa pode arriscar um palpite em vez de perguntar.',
        'Quem acertar ganha 1 ponto e escolhe o número seguinte.',
      ],
      professor: 'Confirma as respostas e pergunta: "Que números já podemos eliminar?"',
    },
    {
      nome: 'Dicionário maluco',
      ano: '4',
      organizacao: 'Grupos de 4 ou 5',
      material: 'Dicionário, papel e lápis',
      objetivo: 'Ampliar o vocabulário e desenvolver a escrita de definições claras.',
      desenvolve: ['Produção de texto', 'Uso do dicionário', 'Criatividade e trabalho em grupo'],
      passos: [
        'O professor escreve no quadro uma palavra pouco conhecida.',
        'Cada grupo inventa um significado que pareça verdadeiro e entrega-o por escrito.',
        'O professor lê todos, misturados com o verdadeiro.',
        'Cada grupo vota num, sem escolher o seu.',
        'Acertar vale 2 pontos. Cada voto recebido na sua invenção vale 1.',
      ],
      professor: 'No fim, pede uma frase com a palavra.',
      tituloExemplos: 'Palavras',
      exemplos: ['alfarrábio (livro antigo)', 'quimera (sonho impossível)', 'balbúrdia (confusão)'],
    },
    {
      nome: 'Mímica do conhecimento',
      ano: '4',
      organizacao: 'Duas equipas',
      material: 'Cartões com palavras das disciplinas',
      objetivo: 'Rever conteúdos através da expressão corporal e da explicação oral.',
      desenvolve: [
        'Expressão corporal',
        'Memória e revisão de conteúdos',
        'Síntese (explicar em poucas palavras)',
      ],
      passos: [
        'Uma criança tira um cartão à sorte e representa a palavra sem falar.',
        'A equipa tem 1 minuto para adivinhar e ganhar 1 ponto.',
        'Para ganhar mais 1, alguém da equipa explica o que a palavra significa.',
        'As equipas jogam à vez.',
      ],
      professor: 'Escolhe palavras já estudadas e completa as explicações.',
      tituloExemplos: 'Palavras',
      exemplos: ['vulcão', 'chuva', 'coração', 'fotossíntese', 'rio', 'planeta', 'agricultor'],
    },

    // 5.º ano
    {
      nome: 'Palavra proibida',
      ano: '5',
      organizacao: 'Duas equipas',
      material: 'Cartões com uma palavra principal e 3 proibidas',
      objetivo: 'Ampliar o vocabulário e a capacidade de explicar ideias com palavras diferentes.',
      desenvolve: ['Expressão oral', 'Uso de sinónimos', 'Pensamento rápido'],
      passos: [
        'Uma criança tira um cartão e explica a palavra à sua equipa.',
        'Não pode dizer a palavra principal nem as proibidas, nem fazer gestos.',
        'Cada acerto em 1 minuto vale 1 ponto.',
        'Se disser uma palavra proibida, perde o cartão, e a equipa adversária ganha 1 ponto.',
      ],
      professor: 'Pede a um adversário que fiscalize as palavras proibidas.',
      tituloExemplos: 'Exemplos',
      exemplos: [
        'Vulcão (proibidas: lava, fogo, montanha)',
        'Biblioteca (proibidas: livro, ler, estante)',
        'Democracia (proibidas: voto, eleição, governo)',
      ],
    },
    {
      nome: 'Número-alvo',
      ano: '5',
      organizacao: 'Grupos de 3 ou 4',
      material: 'Quadro, papel e lápis',
      objetivo: 'Exercitar as quatro operações e mostrar que um problema pode ter várias soluções.',
      desenvolve: ['Cálculo mental', 'Resolução de problemas', 'Persistência e trabalho em grupo'],
      passos: [
        'O professor escreve 4 números e um alvo.',
        'Os grupos têm 3 minutos para chegar ao alvo com as quatro operações.',
        'Cada número só pode ser usado uma vez, e não é obrigatório usar todos.',
        'Acertar vale 3 pontos. Se ninguém acertar, o mais próximo ganha 1.',
        'Cada grupo mostra a sua solução no quadro.',
      ],
      professor: 'Compara as soluções e valoriza os caminhos diferentes.',
      tituloExemplos: 'Exemplos',
      exemplos: [
        'Números 2, 5, 6 e 10, alvo 48: 5 × 10 − 2',
        'Números 3, 4, 7 e 25, alvo 96: 25 × 4 − 7 + 3',
      ],
    },
    {
      nome: 'Leilão de frases',
      ano: '5',
      organizacao: 'Grupos de 4 ou 5',
      material: 'Lista de frases e quadro',
      objetivo: 'Rever a gramática através da análise e da correção de frases.',
      desenvolve: ['Concordância e ortografia', 'Tomada de decisão', 'Gestão de recursos'],
      passos: [
        'Cada grupo começa com 100 moedas de faz de conta.',
        'O professor escreve uma frase, que pode estar certa ou ter um erro.',
        'Os grupos fazem lances, e o maior lance compra a frase.',
        'O comprador diz se a frase está certa ou corrige-a. Se acertar, ganha 1 ponto.',
        'As moedas do lance são gastas de qualquer forma. Vence quem tiver mais pontos.',
      ],
      professor: 'Anota as moedas e explica a regra depois de cada frase.',
      tituloExemplos: 'Frases',
      exemplos: [
        '"Os alunos chegou cedo." (errada: chegaram)',
        '"A gente vamos ao cinema." (errada: a gente vai)',
        '"Nós fomos ao parque ontem." (certa)',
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
        'Promover a aprendizagem de forma lúdica (a brincar), favorecendo a linguagem oral, o raciocínio, a socialização e a participação de todos os alunos, com a mediação do professor.',
      dicas: [
        'Jogar durante 10 a 15 minutos e parar enquanto ainda está divertido.',
        'Fazer uma ronda de teste antes de começar a contar.',
        'Deixar a criança tímida chamar um amigo para ajudar.',
        'Terminar com palmas para todos, sem destacar quem perdeu.',
      ],
    },
    {
      ano: '2',
      objetivoGeral:
        'Consolidar a leitura, a escrita e o cálculo de forma lúdica, estimulando o raciocínio, a criatividade e a cooperação, com a mediação do professor.',
      dicas: [
        'Tempo: jogar durante 15 a 20 minutos.',
        'Pares: juntar quem lê com facilidade com quem ainda precisa de apoio.',
        'Desafio: usar palavras maiores ou contas até 50, se estiver fácil.',
      ],
    },
  ];

  // Só as notas do ano escolhido, ou todas se não houver ano
  notasDoAno = computed(() => this.notas.filter((nota) => !this.ano() || nota.ano === this.ano()));
}
