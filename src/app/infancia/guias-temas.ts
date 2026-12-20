// Objetivo e dicas iguais nos dois temas de motricidade
const objetivoGeral =
  'Desenvolver a coordenação, a força, o equilíbrio e a precisão através da brincadeira, promovendo a autonomia e a confiança de cada criança, com respeito pelo seu ritmo.';

const dicas = [
  {
    nome: 'Pouco e muitas vezes',
    texto: '5 a 15 minutos por dia resultam melhor do que uma sessão longa.',
  },
  {
    nome: 'Primeiro o corpo, depois a mão',
    texto: 'os movimentos amplos ajudam a preparar os mais finos.',
  },
  { nome: 'As duas mãos', texto: 'deixar a criança escolher a mão que usa, sem corrigir.' },
  {
    nome: 'Ajustar o desafio',
    texto: 'mudar a distância, o tamanho ou a quantidade, para não ser fácil nem difícil de mais.',
  },
  {
    nome: 'Segurança',
    texto:
      'até aos 3 anos, não usar peças pequenas nem fios compridos. Vigiar sempre as atividades com água.',
  },
  {
    nome: 'Valorizar a tentativa',
    texto: 'dizer "Conseguiste agarrar sozinho!" em vez de só "Muito bem!".',
  },
  {
    nome: 'Observar',
    texto:
      'as idades são uma orientação. Se houver dúvidas sobre o desenvolvimento de uma criança, conversar com a família.',
  },
];

// Só os temas que têm explicação e dicas próprias
export const guiasTemas = [
  {
    tema: 'motricidade-fina',
    introducao:
      'São os movimentos pequenos e precisos das mãos e dos dedos. Preparam a criança para comer sozinha, vestir-se, desenhar e, mais tarde, escrever.',
    objetivoGeral,
    dicas,
  },
  {
    tema: 'motricidade-grossa',
    introducao:
      'São os movimentos grandes do corpo, como gatinhar, andar, correr, saltar e lançar. Desenvolvem a força, o equilíbrio e a confiança.',
    objetivoGeral,
    dicas,
  },
];
