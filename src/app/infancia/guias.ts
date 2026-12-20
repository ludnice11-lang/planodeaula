// Objetivo e dicas iguais da Sala de 1 ano ao Pré-escolar
const objetivoGeral =
  'Proporcionar experiências criativas, sensoriais e afetivas, ligadas aos momentos do ano, respeitando o ritmo e os interesses de cada criança e fortalecendo a relação com a família e a comunidade.';

const dicas = [
  {
    nome: 'Segurança',
    texto:
      'até aos 3 anos, não usar peças pequenas, balões, missangas ou fios compridos. Nas outras salas, vigiar sempre estes materiais.',
  },
  {
    nome: 'Água',
    texto: 'nunca deixar as crianças sozinhas e esvaziar os recipientes logo no fim.',
  },
  { nome: 'Alergias', texto: 'confirmar antes de usar alimentos, tintas, massas ou plantas.' },
  {
    nome: 'Obra da criança',
    texto: 'não corrigir nem "compor" o trabalho. Cada um deve ficar diferente.',
  },
  {
    nome: 'Todas as famílias',
    texto:
      'no Dia do Pai e no Dia da Mãe, permitir que a criança dedique o trabalho a quem cuida dela.',
  },
  { nome: 'Fotografias', texto: 'pedir autorização antes de as tirar, expor ou publicar.' },
];

// Introdução, objetivo geral e dicas de cada sala. A creche tem os seus próprios
export const guias = [
  {
    sala: 'creche',
    introducao:
      'Atividades para bebés e crianças dos 4 meses aos 3 anos, sempre com um adulto ao lado. Nesta idade, o mais importante é explorar, e não o resultado final.',
    objetivoGeral:
      'Proporcionar experiências sensoriais, afetivas e motoras, ligadas a momentos especiais do ano, respeitando o ritmo de cada criança e fortalecendo a relação entre a creche e a família.',
    dicas: [
      {
        nome: 'Segurança',
        texto:
          'não usar botões, missangas, brilhantes, balões, fios compridos ou outras peças que possam ser engolidas.',
      },
      {
        nome: 'Tintas',
        texto:
          'escolher as próprias para a idade, laváveis e sem substâncias tóxicas, e testar antes numa pequena zona da pele.',
      },
      { nome: 'Tempo', texto: '5 a 15 minutos bastam. Parar quando o bebé mostrar cansaço.' },
      {
        nome: 'Sem obrigar',
        texto: 'se não quiser tocar na tinta, pode observar ou usar uma esponja.',
      },
      { nome: 'Grupos pequenos', texto: '2 a 4 crianças de cada vez.' },
      {
        nome: 'Todas as famílias',
        texto: 'nos dias da Mãe e do Pai, adaptar a lembrança a quem cuida da criança.',
      },
      { nome: 'Fotografias', texto: 'pedir autorização antes de as tirar ou expor.' },
    ],
  },
  {
    sala: 'sala-1-ano',
    introducao: 'Atividades para crianças dos 12 aos 24 meses.',
    objetivoGeral,
    dicas,
  },
  {
    sala: 'sala-2-anos',
    introducao: 'Atividades para crianças dos 24 aos 36 meses.',
    objetivoGeral,
    dicas,
  },
  {
    sala: 'sala-3-anos',
    introducao: 'Atividades para crianças de 3 anos.',
    objetivoGeral,
    dicas,
  },
  {
    sala: 'pre-escolar',
    introducao: 'Atividades para crianças dos 4 aos 6 anos.',
    objetivoGeral,
    dicas,
  },
];
