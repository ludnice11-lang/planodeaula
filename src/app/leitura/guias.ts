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
];
