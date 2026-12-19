// Informações de cada ideia (o ? marca as que podem faltar)
export interface Ideia {
  ano: string;
  nome: string;
  quando: string;
  como: string;
  material: string;
  passos: string[];
  desafios?: string[];
  objetivo: string;
  habilidades: string;
}

export const ideias: Ideia[] = [
  // 1.º ano
  {
    ano: '1',
    nome: 'A mala misteriosa',
    quando: 'antes da leitura',
    como: 'turma toda',
    material: 'uma mala e 4 ou 5 objetos ligados à história.',
    passos: [
      'O professor tira um objeto de cada vez, com muito suspense.',
      'As crianças dizem para que serve e de quem será.',
      'Em conjunto, inventam uma história com todos os objetos.',
      'Leem o livro e descobrem onde aparece cada um.',
    ],
    objetivo: 'Despertar a curiosidade e fazer previsões.',
    habilidades: 'imaginação, oralidade, atenção.',
  },
  {
    ano: '1',
    nome: 'O bolo da história',
    quando: 'depois da leitura',
    como: 'grupos de 3',
    material: '3 caixas de tamanhos diferentes, papel, cola e lápis de cor.',
    passos: [
      'Cada caixa é uma camada: princípio, meio e fim.',
      'Cada criança desenha uma parte e cola-a na sua caixa.',
      'O grupo empilha o bolo e conta a história, camada a camada.',
      'No topo, coloca uma "cereja" com a parte preferida.',
    ],
    objetivo: 'Compreender a sequência de uma história.',
    habilidades: 'reconto, organização, cooperação.',
  },
  {
    ano: '1',
    nome: 'Ler para um amigo especial',
    quando: 'TPC (trabalho para casa)',
    como: 'em casa',
    material: 'um livro e um peluche, boneco ou animal de estimação.',
    passos: [
      'A criança escolhe um ouvinte e prepara um cantinho confortável.',
      'Lê ou conta a história pelas imagens, com vozes diferentes.',
      'Desenha a "opinião" do ouvinte: adorou, riu-se ou adormeceu?',
      'Na escola, conta como correu.',
    ],
    objetivo: 'Ganhar confiança na leitura, sem medo de errar.',
    habilidades: 'leitura em voz alta, expressão, autonomia.',
  },

  // 2.º ano
  {
    ano: '2',
    nome: 'Detetives da capa',
    quando: 'antes da leitura',
    como: 'pares',
    material: 'capa tapada com papel, com pequenas janelas que se abrem.',
    passos: [
      'O professor abre uma janela de cada vez.',
      'Os pares anotam pistas: cores, personagens, lugares.',
      'Escrevem um título inventado e uma frase sobre a história.',
      'Destapam a capa e comparam com o título verdadeiro.',
    ],
    objetivo: 'Observar a capa e levantar hipóteses.',
    habilidades: 'observação, dedução, escrita.',
  },
  {
    ano: '2',
    nome: 'Encontro de personagens',
    quando: 'depois da leitura',
    como: 'turma toda',
    material: 'crachás e acessórios simples.',
    passos: [
      'Cada criança escolhe uma personagem, do mesmo livro ou de livros diferentes.',
      'Prepara 3 respostas: "Quem sou? Do que gosto? Qual é o meu problema?"',
      'Na "festa", as personagens circulam e conversam.',
      'No fim, cada uma diz quem gostaria de ter como amigo, e porquê.',
    ],
    objetivo: 'Compreender melhor as personagens.',
    habilidades: 'interpretação, oralidade, empatia.',
  },
  {
    ano: '2',
    nome: 'A leitura mais divertida',
    quando: 'TPC (trabalho para casa), durante uma semana',
    como: 'em casa',
    material: 'um cartão com 6 desafios.',
    passos: [
      'A criança lê alguns minutos por dia e risca os desafios que conseguir.',
      'Depois, desenha ou escreve sobre a leitura preferida.',
    ],
    desafios: [
      'Ler dentro de uma tenda de lençóis',
      'Ler com uma lanterna',
      'Ler com voz de robô',
      'Ler para alguém da família',
      'Ler com um chapéu engraçado',
      'Ler ao ar livre',
    ],
    objetivo: 'Associar a leitura a momentos felizes.',
    habilidades: 'hábito de leitura, fluência, autonomia.',
  },

  // 3.º ano
  {
    ano: '3',
    nome: 'Chuva de palavras',
    quando: 'antes da leitura',
    como: 'grupos de 4',
    material: '8 palavras importantes do livro, em gotas de papel.',
    passos: [
      'Cada grupo recebe as mesmas palavras.',
      'Escreve uma pequena história que use todas.',
      'Os grupos leem as suas versões.',
      'Durante a leitura do livro, levantam a gota quando ouvem a palavra.',
    ],
    objetivo: 'Conhecer o vocabulário e criar expectativa.',
    habilidades: 'escrita, vocabulário, escuta ativa.',
  },
  {
    ano: '3',
    nome: 'Jornal da história',
    quando: 'depois da leitura',
    como: 'grupos de 4 ou 5',
    material: 'folha grande, canetas e recortes.',
    passos: [
      'O grupo transforma o livro numa página de jornal.',
      'Divide as secções: notícia principal, entrevista, anúncio, meteorologia e anedota.',
      'Exemplo de título: "Lobo é visto a soprar casas!"',
      'Os jornais ficam expostos, e cada aluno comenta um de outro grupo.',
    ],
    objetivo: 'Recontar a história em diferentes tipos de texto.',
    habilidades: 'síntese, escrita criativa, trabalho em equipa.',
  },
  {
    ano: '3',
    nome: 'O livro numa caixa',
    quando: 'TPC (trabalho para casa)',
    como: 'em casa, com ajuda se precisar',
    material: 'caixa de sapatos e materiais reciclados.',
    passos: [
      'No interior, a criança constrói a cena mais importante.',
      'Na tampa, escreve o título e o autor.',
      'Nos lados, coloca as personagens, o problema, a solução e a sua opinião.',
      'Na escola, faz-se uma exposição com visitas guiadas.',
    ],
    objetivo: 'Mostrar o que compreendeu de forma criativa.',
    habilidades: 'compreensão, construção, apresentação.',
  },

  // 4.º ano
  {
    ano: '4',
    nome: 'Leilão de livros',
    quando: 'antes da leitura',
    como: 'grupos de 4',
    material: '5 ou 6 livros e 100 moedas de papel por grupo.',
    passos: [
      'O professor apresenta cada livro em um minuto, sem contar o final.',
      'Os grupos espreitam a capa, a contracapa e a primeira página.',
      'Fazem lances pelos livros que mais querem ler.',
      'Cada grupo lê o que ganhou e, no fim, diz se "valeu o preço".',
    ],
    objetivo: 'Aprender a escolher livros e a justificar a escolha.',
    habilidades: 'argumentação, tomada de decisão, cálculo.',
  },
  {
    ano: '4',
    nome: 'O final está em obras!',
    quando: 'perto do fim da leitura',
    como: 'grupos de 3 ou 4',
    material: 'papel, canetas e adereços.',
    passos: [
      'O professor para a leitura antes do último capítulo.',
      'Cada grupo recebe um estilo: comédia, mistério, aventura ou ficção científica.',
      'Escreve e apresenta o seu final.',
      'Lê-se o final verdadeiro, e a turma compara.',
    ],
    objetivo: 'Criar finais coerentes com a história.',
    habilidades: 'criatividade, coerência, expressão dramática.',
  },
  {
    ano: '4',
    nome: 'Conversa secreta entre personagens',
    quando: 'TPC (trabalho para casa)',
    como: 'individual, em casa',
    material: 'folha com o desenho de um telemóvel.',
    passos: [
      'O aluno escolhe duas personagens e um momento da história.',
      'Escreve uma troca de 8 a 10 mensagens entre elas.',
      'Inventa as fotografias de perfil e os símbolos que usariam.',
      'Na escola, os colegas tentam adivinhar o momento.',
    ],
    objetivo: 'Compreender a forma de pensar e de falar das personagens.',
    habilidades: 'diálogo, interpretação, escrita.',
  },

  // 5.º ano
  {
    ano: '5',
    nome: 'Encontro às cegas com um livro',
    quando: 'antes da leitura',
    como: 'turma toda',
    material: 'livros embrulhados em papel, cada um com 4 pistas.',
    passos: [
      'O embrulho diz apenas: "Tenho mistério, um segredo de família, um cão e muita chuva."',
      'Cada aluno escolhe um pelas pistas.',
      'Desembrulha, lê as primeiras 10 páginas e dá uma nota à "primeira impressão".',
      'Decide se continua ou se troca, e explica porquê.',
      'No fim, prepara um embrulho para outro leitor.',
    ],
    objetivo: 'Descobrir novos livros sem julgar pela capa.',
    habilidades: 'escolha, opinião, curiosidade.',
  },
  {
    ano: '5',
    nome: 'Sala de fuga literária',
    quando: 'depois da leitura',
    como: 'grupos de 4 ou 5',
    material: 'envelopes, papel e uma caixa.',
    passos: [
      'Cada grupo cria 4 enigmas sobre o livro: código, puzzle, palavra escondida e pergunta difícil.',
      'Cada resposta dá um algarismo ou uma letra do código final.',
      'Os grupos trocam os jogos e têm 20 minutos para "escapar".',
      'No fim, votam no enigma mais criativo.',
    ],
    objetivo: 'Rever a história de forma desafiante.',
    habilidades: 'compreensão, raciocínio lógico, cooperação.',
  },
  {
    ano: '5',
    nome: 'Trailer do livro',
    quando: 'TPC (trabalho para casa), durante uma semana',
    como: 'individual ou em pares',
    material: 'papel para o guião e telemóvel ou tablet, com autorização da família.',
    passos: [
      'O aluno planeia um vídeo de 30 a 60 segundos, em 5 cenas.',
      'Usa desenhos, objetos, voz e sons, sem precisar de mostrar a cara.',
      'Cria suspense, mas não revela o final.',
      'Termina com uma pergunta: "E tu, abrias aquela porta?"',
      'Quem não tiver equipamento faz um cartaz de cinema ou apresenta ao vivo.',
    ],
    objetivo: 'Convencer outras pessoas a ler um livro.',
    habilidades: 'síntese, comunicação, criatividade digital.',
  },
];
