// Um ponto da lista: o nome fica a negrito
interface Ponto {
  nome?: string;
  texto: string;
}

// Uma área a observar na criança
interface Area {
  nome: string;
  observar: string;
  comecar: string;
}

// Cada secção é um cartão branco. O "?" quer dizer que pode faltar
interface Seccao {
  titulo: string;
  pontos?: Ponto[];
  areas?: Area[];
  modelo?: string[];
  nota?: string;
}

interface TextoRelatorio {
  // Igual ao endereço em salas.ts
  sala: string;
  seccoes: Seccao[];
  cuidados: Ponto[];
  verificar: string[];
}

// Textos dos relatórios de cada sala
export const textos: TextoRelatorio[] = [
  {
    sala: 'creche',
    seccoes: [
      {
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Relatório de Apreciação' },
          { texto: 'Registo de Desenvolvimento e Aprendizagem' },
          { texto: 'O Meu Percurso na Creche' },
          { texto: 'As Minhas Primeiras Conquistas' },
          { texto: 'Pequenos Passos, Grandes Descobertas' },
        ],
      },
      {
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, idade, sala, período e educador(a). Vai no cabeçalho.',
          },
          { nome: 'Introdução', texto: 'adaptação, bem-estar e forma de ser. Ocupa 1 parágrafo.' },
          {
            nome: 'Desenvolvimento',
            texto: 'o que se observou em cada área. Ocupa 1 parágrafo curto por área.',
          },
          {
            nome: 'Conclusão',
            texto: 'conquistas, próximos passos e mensagem à família. Ocupa 1 parágrafo.',
          },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          { nome: 'Pela adaptação', texto: '"Desde a sua entrada na creche, o/a [Nome] tem..."' },
          { nome: 'Pela forma de ser', texto: '"O/A [Nome] é um bebé..."' },
          { nome: 'Pela evolução', texto: '"Ao longo deste período, observámos que..."' },
          { nome: 'Pelas relações', texto: '"Na sala, o/a [Nome] procura..."' },
          { nome: 'Por um momento', texto: '"Um dos momentos preferidos do/a [Nome] é..."' },
        ],
      },
      {
        titulo: 'Áreas a observar',
        areas: [
          {
            nome: 'Adaptação e bem-estar',
            observar: 'chegada, separação da família, formas de se acalmar.',
            comecar: '"No momento da chegada..." ou "Para se acalmar, procura..."',
          },
          {
            nome: 'Relações e emoções',
            observar: 'ligação aos adultos, interesse pelos outros bebés, expressão das emoções.',
            comecar: '"Na relação com os adultos..." ou "Mostra alegria quando..."',
          },
          {
            nome: 'Movimento',
            observar: 'rolar, sentar, gatinhar, andar, agarrar e largar.',
            comecar: '"Desloca-se..." ou "Com as mãos, já consegue..."',
          },
          {
            nome: 'Comunicação e linguagem',
            observar: 'olhar, sorriso, choro, gestos, balbucios, primeiras palavras.',
            comecar: '"Comunica através de..." ou "Quando ouve o seu nome..."',
          },
          {
            nome: 'Brincadeira e descoberta',
            observar: 'brinquedos preferidos, curiosidade, concentração, repetição de ações.',
            comecar: '"Mostra interesse por..." ou "Gosta de explorar..."',
          },
          {
            nome: 'Música, arte e sentidos',
            observar: 'reação a sons, canções, texturas, cores e histórias.',
            comecar: '"Ao ouvir música..." ou "No contacto com diferentes texturas..."',
          },
          {
            nome: 'Rotinas e autonomia',
            observar: 'refeições, sono, higiene e colaboração nos cuidados.',
            comecar: '"Durante as refeições..." ou "Na hora do descanso..."',
          },
        ],
      },
      {
        titulo: 'O que valorizar em cada idade',
        pontos: [
          {
            nome: 'Até aos 12 meses',
            texto:
              'vínculo, olhar, sorriso, sons, exploração com a boca e as mãos, primeiros movimentos.',
          },
          {
            nome: 'Dos 12 aos 24 meses',
            texto: 'andar, primeiras palavras, imitação, comer com ajuda, interesse pelos outros.',
          },
          {
            nome: 'Dos 24 aos 36 meses',
            texto:
              'frases curtas, faz de conta, autonomia, escolhas, brincar ao lado dos outros e com os outros.',
          },
        ],
        nota: 'As idades são apenas uma orientação, pois cada criança tem o seu ritmo.',
      },
      {
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'curioso/a, atento/a, sereno/a, alegre, expressivo/a, afetuoso/a, determinado/a.',
          },
          {
            nome: 'Verbos',
            texto: 'explora, observa, procura, reage, experimenta, participa, descobre, manifesta.',
          },
          {
            nome: 'Evolução',
            texto: 'gradualmente, ao seu ritmo, com mais segurança, cada vez mais, tem vindo a.',
          },
          {
            nome: 'Ligação entre ideias',
            texto: 'além disso, também, por vezes, neste momento, da mesma forma.',
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          { nome: 'Conquistas', texto: '"Destacamos, neste período..."' },
          { nome: 'Próximos passos', texto: '"Continuaremos a proporcionar..."' },
          { nome: 'Família', texto: '"Agradecemos a confiança e a partilha diária..."' },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'Desde [momento], o/a [Nome] tem mostrado [adaptação]. É um bebé [duas características], que gosta de [interesse].',
          'Na relação com os outros, [o que se observou]. No movimento, já [conquista] e começa a [conquista em curso]. Comunica através de [formas] e explora [materiais] com [atitude].',
          'Nas rotinas, [refeições, sono e higiene].',
          'Destacamos [principal conquista]. Continuaremos a [próximo passo], respeitando o seu ritmo. Agradecemos à família [mensagem].',
        ],
      },
    ],
    cuidados: [
      {
        nome: 'Descrever o que se viu',
        texto: '"Sorri quando os colegas se aproximam", em vez de "É sociável".',
      },
      {
        nome: 'Evitar rótulos',
        texto: 'não usar palavras como "chorão", "preguiçoso" ou "agressivo".',
      },
      {
        nome: 'Não comparar',
        texto: 'não fazer comparações com outras crianças nem sugerir diagnósticos.',
      },
      {
        nome: 'Falar das dificuldades com cuidado',
        texto:
          'dizer o que acontece e como a equipa apoia. As preocupações conversam-se primeiro com a família.',
      },
      {
        nome: 'Incluir um momento único',
        texto: 'escolher um de cada bebé, para evitar textos iguais.',
      },
      {
        nome: 'Proteger a privacidade',
        texto:
          'não referir o nome de outras crianças nem partilhar dados de saúde sem necessidade.',
      },
    ],
    verificar: [
      'O nome, a idade e as datas estão certos?',
      'Há exemplos concretos?',
      'A linguagem é simples e positiva?',
      'Estão incluídos os próximos passos?',
      'O texto foi relido por outra pessoa?',
    ],
  },
];
