// Conselhos ao lado dos livros: cada ano tem os seus
export interface Guia {
  ano: string;
  titulo: string;
  pontos: { nome?: string; texto: string }[];
}

export const guias: Guia[] = [
  // 1.º ano
  {
    ano: '1',
    titulo: 'Como trabalhar cada livro',
    pontos: [
      { nome: 'Antes', texto: 'mostrar a capa e perguntar: "O que vai acontecer?"' },
      { nome: 'Durante', texto: 'parar num momento importante: "Como se sente esta personagem?"' },
      { nome: 'Depois', texto: 'conversar, fazer a atividade e ligar à vida da turma.' },
      {
        nome: 'Compromisso',
        texto: 'escolher uma ação para a semana, como convidar alguém que está sozinho.',
      },
    ],
  },
  {
    ano: '1',
    titulo: 'Dicas',
    pontos: [
      { texto: 'Nunca usar um aluno como exemplo ao falar de racismo, diferença ou bullying.' },
      { texto: 'Não guardar estes temas para um só dia: distribuir os livros ao longo do ano.' },
      { texto: 'Ler o livro completo antes, para preparar respostas a perguntas difíceis.' },
    ],
  },

  // 2.º ano
  {
    ano: '2',
    titulo: 'Como trabalhar cada livro',
    pontos: [
      { nome: 'Antes', texto: 'ler o título e escrever uma previsão.' },
      {
        nome: 'Durante',
        texto: 'parar e perguntar: "O que farias no lugar desta personagem?"',
      },
      {
        nome: 'Depois',
        texto: 'responder por escrito a uma pergunta sobre o texto e a outra de opinião.',
      },
      {
        nome: 'Compromisso',
        texto: 'combinar uma ação da turma, como incluir alguém novo numa brincadeira.',
      },
    ],
  },
  {
    ano: '2',
    titulo: 'Ideias para o ano todo',
    pontos: [
      {
        nome: 'Passaporte de leitura',
        texto: 'por cada livro, registar o título, o valor e uma frase preferida.',
      },
      { nome: 'Árvore dos valores', texto: 'acrescentar uma folha com o que se aprendeu.' },
      {
        nome: 'Leitura em casa',
        texto: 'enviar o livro num saco, com uma pergunta para conversar em família.',
      },
    ],
  },

  // 3.º ano
  {
    ano: '3',
    titulo: 'Como trabalhar cada livro',
    pontos: [
      { nome: 'Antes', texto: 'investigar o autor e prever a história.' },
      {
        nome: 'Durante',
        texto: 'registar num diário de leitura uma frase, uma dúvida e uma emoção.',
      },
      {
        nome: 'Depois',
        texto:
          'fazer um círculo de leitura, em que cada aluno tem uma função: resumir, perguntar, ilustrar ou relacionar com a vida.',
      },
      {
        nome: 'Compromisso',
        texto: 'transformar o valor numa ação da escola, como uma campanha ou uma exposição.',
      },
    ],
  },
  {
    ano: '3',
    titulo: 'Perguntas para qualquer livro',
    pontos: [
      { texto: 'Quem tem voz na história, e quem não tem?' },
      { texto: 'Que escolha mudou tudo?' },
      { texto: 'O que farias de outra forma?' },
      { texto: 'Onde vês esta situação na vida real?' },
    ],
  },

  // 4.º ano
  {
    ano: '4',
    titulo: 'Como trabalhar cada livro',
    pontos: [
      { nome: 'Antes', texto: 'pesquisar o autor, a época e o lugar da história.' },
      { nome: 'Durante', texto: 'manter um diário de leitura com citações, perguntas e opiniões.' },
      {
        nome: 'Depois',
        texto:
          'escolher um projeto: debate, podcast, carta ao autor, teatro ou booktrailer (pequeno vídeo que convida a ler).',
      },
      {
        nome: 'Compromisso',
        texto: 'identificar um problema parecido na comunidade e propor uma ação.',
      },
    ],
  },
  {
    ano: '4',
    titulo: 'Perguntas para debate',
    pontos: [
      { texto: 'Quem tinha poder na história? Usou-o bem?' },
      { texto: 'Há alguma situação em que seja certo desobedecer?' },
      { texto: 'Que personagem mudou mais, e porquê?' },
      { texto: 'O que faltou saber sobre quem foi tratado de forma injusta?' },
    ],
  },

  // 5.º ano
  {
    ano: '5',
    titulo: 'Como trabalhar cada livro',
    pontos: [
      { nome: 'Antes', texto: 'investigar a época, o país e o autor.' },
      {
        nome: 'Durante',
        texto:
          'criar clubes de leitura, com funções que mudam: moderador, investigador, crítico e ilustrador.',
      },
      {
        nome: 'Depois',
        texto:
          'produzir algo para outras pessoas: podcast, jornal, exposição, peça ou recensão (texto de opinião sobre um livro).',
      },
      {
        nome: 'Compromisso',
        texto: 'identificar um problema da escola e apresentar uma proposta à direção.',
      },
    ],
  },
  {
    ano: '5',
    titulo: 'Projeto entre disciplinas: "Vozes que mudam o mundo"',
    pontos: [
      { nome: 'Português', texto: 'ler e escrever um texto de opinião.' },
      {
        nome: 'História e Geografia de Portugal',
        texto: 'situar os acontecimentos no tempo e no mapa.',
      },
      { nome: 'Inglês', texto: 'criar legendas para a exposição.' },
      { nome: 'Educação Visual', texto: 'desenhar retratos e cartazes.' },
      { nome: 'TIC', texto: 'montar uma apresentação ou um vídeo.' },
      { nome: 'Cidadania', texto: 'organizar um debate aberto à escola.' },
    ],
  },
  {
    ano: '5',
    titulo: 'Cuidados com temas sensíveis',
    pontos: [
      {
        nome: 'Não pedir experiências pessoais',
        texto: 'usar as personagens para falar de bullying, racismo ou violência.',
      },
      {
        nome: 'Deixar uma porta aberta',
        texto: 'dizer com quem os alunos podem falar em privado.',
      },
      {
        nome: 'Agir',
        texto:
          'se houver sinais de bullying ou perigo, seguir os procedimentos da escola. Uma leitura não substitui essa ajuda.',
      },
    ],
  },
];
