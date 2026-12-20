// Informações de cada atividade (o ? marca as que podem faltar)
export interface Atividade {
  // Endereços da sala e do tema a que pertence
  sala: string;
  tema: string;
  nome: string;
  idade: string;
  material: string;
  passos: string[];
  cuidado?: string;
  objetivo: string;
  desenvolve: string;
}

export const atividades: Atividade[] = [
  // Creche
  {
    sala: 'creche',
    tema: 'natal',
    nome: 'A árvore das sensações',
    idade: 'a partir dos 6 meses',
    material: 'árvore grande de feltro na parede, formas grandes de tecido com velcro bem cosido.',
    passos: [
      'Prender a árvore à altura dos bebés.',
      'Deixá-los tocar, puxar e voltar a colar as formas.',
      'Nomear o que exploram: "É macio! É vermelho!"',
      'Acompanhar com uma canção de Natal suave.',
    ],
    objetivo: 'Explorar texturas e cores num ambiente festivo.',
    desenvolve: 'tato, preensão (agarrar), linguagem.',
  },
  {
    sala: 'creche',
    tema: 'carnaval',
    nome: 'O baile dos lenços',
    idade: 'a partir dos 6 meses',
    material: 'lenços leves e grandes, espelho seguro e música alegre.',
    passos: [
      'Agitar os lenços ao ritmo da música.',
      'Brincar ao "cucu", escondendo a cara do adulto.',
      'Deixar as crianças verem-se ao espelho com chapéus macios.',
      'Os mais crescidos dançam, e os mais novos vão ao colo.',
    ],
    cuidado: 'Não tapar a cara dos bebés nem prender lenços ao pescoço.',
    objetivo: 'Viver a música e o movimento com alegria.',
    desenvolve: 'expressão corporal, reconhecimento de si, vínculo.',
  },
  {
    sala: 'creche',
    tema: 'dia-do-pai',
    nome: 'O meu abraço tem este tamanho',
    idade: 'a partir dos 4 meses',
    material: 'papel comprido, tinta própria para bebés e toalhitas.',
    passos: [
      'Carimbar uma mão em cada ponta do papel.',
      'Medir a distância entre os braços abertos da criança e cortar o papel com esse tamanho.',
      'O adulto escreve: "O meu abraço tem este tamanho!"',
      'Enrolar e oferecer.',
    ],
    objetivo: 'Criar uma lembrança que valorize o afeto.',
    desenvolve: 'tato, noção do corpo, vínculo.',
  },
  {
    sala: 'creche',
    tema: 'pascoa',
    nome: 'O ninho das surpresas',
    idade: 'a partir dos 8 meses',
    material: 'cesto, tecidos macios e ovos grandes de plástico ou madeira, sem peças soltas.',
    passos: [
      'Esconder os ovos debaixo dos tecidos, à vista da criança.',
      'Perguntar: "Onde está o ovo?"',
      'Celebrar cada descoberta.',
      'Os mais crescidos podem juntar os ovos por cor.',
    ],
    objetivo: 'Descobrir que os objetos continuam a existir mesmo escondidos.',
    desenvolve: 'curiosidade, coordenação, atenção.',
  },
  {
    sala: 'creche',
    tema: 'dia-da-mae',
    nome: 'Flor de mãozinhas',
    idade: 'a partir dos 4 meses',
    material: 'cartolina, tinta própria para bebés e uma fotografia da criança.',
    passos: [
      'Colar a fotografia no centro da folha.',
      'Carimbar as mãos à volta, como pétalas.',
      'O adulto desenha o caule e escreve uma frase: "Contigo, floresço."',
      'Os mais crescidos pintam o fundo com os dedos.',
    ],
    objetivo: 'Explorar a tinta e criar um presente com significado.',
    desenvolve: 'tato, expressão artística, afeto.',
  },
  {
    sala: 'creche',
    tema: 'dia-da-familia',
    nome: 'O livro de quem gosta de mim',
    idade: 'a partir dos 6 meses',
    material: 'fotografias enviadas pelas famílias, cartão grosso e plastificação.',
    passos: [
      'Fazer um pequeno livro para cada criança, com cantos arredondados.',
      'Ver as fotografias ao colo: "Quem é? É a avó!"',
      'Deixar o livro num lugar acessível.',
      'Usá-lo também nos momentos de saudade.',
    ],
    objetivo: 'Reforçar a segurança e a ligação entre casa e creche.',
    desenvolve: 'memória, linguagem, conforto emocional.',
  },
  {
    sala: 'creche',
    tema: 'dia-da-crianca',
    nome: 'Festa das bolinhas de sabão',
    idade: 'todas',
    material: 'bolinhas de sabão próprias para crianças, mantas e música.',
    passos: [
      'Sentar os bebés em mantas, à sombra.',
      'O adulto faz as bolinhas, longe das caras.',
      'Os bebés seguem-nas com o olhar, e os mais crescidos tentam apanhá-las.',
      'Terminar com uma canção e fruta adequada à idade.',
    ],
    objetivo: 'Celebrar a infância com brincadeira ao ar livre.',
    desenvolve: 'visão, movimento, alegria partilhada.',
  },
  {
    sala: 'creche',
    tema: 'outono',
    nome: 'Caminho das folhas',
    idade: 'a partir dos 9 meses',
    material: 'folhas grandes e limpas, plástico autocolante transparente e fita larga.',
    passos: [
      'Fechar as folhas entre duas camadas de plástico, bem seladas.',
      'Colar o caminho no chão.',
      'As crianças gatinham ou andam por cima, descalças.',
      'O adulto nomeia cores e formas.',
    ],
    objetivo: 'Conhecer elementos da natureza em segurança.',
    desenvolve: 'movimento, equilíbrio, observação.',
  },
  {
    sala: 'creche',
    tema: 'verao',
    nome: 'Pequenos exploradores da água',
    idade: 'a partir dos 6 meses, já sentados',
    material: 'tabuleiros baixos, pouca água morna, copos e esponjas grandes.',
    passos: [
      'Colocar cerca de 2 dedos de água em cada tabuleiro.',
      'Deixar bater, encher, entornar e espremer.',
      'Usar palavras simples: "cheio", "vazio", "molhado".',
      'Secar e mudar a roupa logo a seguir.',
    ],
    cuidado:
      'Nunca deixar uma criança sozinha junto da água, nem por segundos. Esvaziar os tabuleiros no fim.',
    objetivo: 'Descobrir a água através dos sentidos.',
    desenvolve: 'coordenação, causa e efeito, linguagem.',
  },
  {
    sala: 'creche',
    tema: 'livres',
    nome: 'Pintura que se pode provar',
    idade: 'a partir dos 6 meses, se já comerem os ingredientes',
    material: 'iogurte natural, puré de beterraba, manga ou espinafre, e tabuleiros.',
    passos: [
      'Misturar o iogurte com cada puré, para fazer várias cores.',
      'Colocar pequenas porções no tabuleiro da cadeira.',
      'Deixar tocar, espalhar e provar.',
      'Pousar uma folha por cima e levantar: fica uma impressão!',
    ],
    cuidado: 'Confirmar alergias e usar só alimentos já introduzidos pela família.',
    objetivo: 'Experimentar cores, cheiros, sabores e texturas.',
    desenvolve: 'sentidos, criatividade, preensão.',
  },
];
