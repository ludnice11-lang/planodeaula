// Informações de cada livro (o ? marca as que podem faltar)
export interface Livro {
  nome: string;
  autoria: string;
  temas: string;
  valores: string;
  sobre: string;
  disciplinas: string;
  conceito: string;
  atividade: string;
  cuidado?: string;
  reflexao?: string;
  nivel?: string;
  formato?: string;
}

// Livros do mesmo ano e do mesmo tema
export interface Grupo {
  ano: string;
  tema: string;
  livros: Livro[];
}

export const grupos: Grupo[] = [
  // 1.º ano
  {
    ano: '1',
    tema: 'Racismo, identidade e cultura',
    livros: [
      {
        nome: 'Meninos de Todas as Cores',
        autoria: 'Luísa Ducla Soares (edição recente: ASA)',
        temas: 'racismo, diversidade, viagens',
        valores: 'igualdade, respeito',
        sobre: 'Um menino viaja pelo mundo e conhece crianças de várias cores.',
        disciplinas: 'Português, Estudo do Meio, Cidadania, Educação Artística',
        conceito: 'Ninguém vale mais ou menos pela cor da pele.',
        atividade: 'Misturar tintas até encontrar o próprio tom de pele e fazer um mural de mãos.',
        cuidado:
          'Explicar que chamar "amarelos" ou "vermelhos" a pessoas é uma linguagem antiga e pode magoar.',
      },
      {
        nome: 'Menina Bonita do Laço de Fita',
        autoria: 'Ana Maria Machado (edição brasileira: Ática)',
        temas: 'racismo, identidade negra, família',
        valores: 'autoestima, orgulho nas origens',
        sobre: 'Um coelho branco admira uma menina negra e quer saber o segredo da sua cor.',
        disciplinas: 'Português, Estudo do Meio, Cidadania, Educação Artística',
        conceito: 'As características herdadas da família.',
        atividade:
          'Descobrir com quem nos parecemos e fazer um autorretrato. Incluir também traços escolhidos ou aprendidos, pois há famílias adotivas.',
      },
      {
        nome: 'A Viagem',
        autoria: 'Francesca Sanna (Fábula)',
        temas: 'refugiados, guerra, migração',
        valores: 'empatia, acolhimento, coragem',
        sobre: 'Uma família tem de deixar a sua casa para procurar segurança.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'Há pessoas que partem porque não têm escolha.',
        atividade: 'Criar um cartaz de boas-vindas para um colega novo.',
        cuidado:
          'Aborda a guerra e a perda. Ler antes e ter atenção a crianças com vivências semelhantes.',
      },
    ],
  },
  {
    ano: '1',
    tema: 'Diferenças humanas e inclusão',
    livros: [
      {
        nome: 'Elmer',
        autoria: 'David McKee',
        temas: 'diferença, identidade, amizade',
        valores: 'autoaceitação, alegria de ser único',
        sobre: 'Um elefante aos quadrados coloridos tenta ser igual aos outros.',
        disciplinas: 'Português, Matemática, Educação Artística, Cidadania',
        conceito: 'Ser diferente não é um defeito.',
        atividade:
          'Decorar um quadrado cada um e montar um Elmer gigante, contando cores e padrões.',
      },
      {
        nome: 'A Ovelhinha Preta',
        autoria: 'Elizabeth Shaw (Caminho)',
        temas: 'exclusão, diferença',
        valores: 'respeito, confiança em si',
        sobre: 'Uma ovelha posta de parte acaba por salvar o rebanho numa tempestade de neve.',
        disciplinas: 'Português (som "nh"), Estudo do Meio, Cidadania',
        conceito: 'A diferença pode ser uma força.',
        atividade: 'Escrever numa ovelha de papel "Eu sou especial porque...".',
        reflexao: 'E se ela não tivesse salvado ninguém? Mereceria respeito na mesma.',
      },
      {
        nome: 'Com 3 Novelos (o mundo dá muitas voltas)',
        autoria: 'Henriqueta Cristina e Yara Kono (Planeta Tangerina)',
        temas: 'liberdade, igualdade, mudança de país',
        valores: 'liberdade, criatividade',
        sobre: 'Uma mãe transforma camisolas todas iguais com apenas três novelos.',
        disciplinas: 'Matemática, Português, Educação Artística, Cidadania',
        conceito: 'Igualdade de direitos não é sermos todos iguais.',
        atividade: 'Criar camisolas de papel com padrões de três cores.',
      },
    ],
  },
  {
    ano: '1',
    tema: 'Bullying e autoestima',
    livros: [
      {
        nome: 'Orelhas de Borboleta',
        autoria: 'Luisa Aguilar e André Neves (Kalandraka)',
        temas: 'bullying, troça, aparência',
        valores: 'autoestima, respeito',
        sobre: 'A Mara é gozada pelos colegas e responde com imaginação.',
        disciplinas: 'Português, Cidadania, Expressão Dramática',
        conceito: 'As palavras podem magoar.',
        atividade: 'Dramatizar três papéis: quem goza, quem é gozado e quem ajuda.',
        cuidado:
          'Deixar claro que a criança gozada não tem de resolver tudo sozinha. Deve contar a um adulto.',
      },
      {
        nome: 'O Ponto',
        autoria: 'Peter H. Reynolds',
        temas: 'medo de errar, criatividade',
        valores: 'confiança, persistência',
        sobre: 'Uma menina que diz não saber desenhar começa com um simples ponto.',
        disciplinas: 'Educação Artística, Português, Cidadania',
        conceito: '"Ainda não consigo" é diferente de "não consigo".',
        atividade: 'Fazer uma exposição em que todos os desenhos começam por um ponto.',
      },
    ],
  },
  {
    ano: '1',
    tema: 'Emoções e igualdade de género',
    livros: [
      {
        nome: 'O Monstro das Cores',
        autoria: 'Anna Llenas (Nuvem de Letras)',
        temas: 'emoções, autocontrolo',
        valores: 'autoconhecimento, empatia',
        sobre: 'Um monstro com as emoções baralhadas aprende a arrumá-las.',
        disciplinas: 'Cidadania, Português, Educação Artística, Matemática',
        conceito: 'Todas as emoções são válidas, mas nem todas as ações.',
        atividade: 'Criar frascos das emoções e um gráfico: "Como me sinto hoje?"',
      },
      {
        nome: 'Todos Fazemos Tudo',
        autoria: 'Madalena Matoso (Planeta Tangerina)',
        temas: 'igualdade de género, tarefas, idades',
        valores: 'igualdade, partilha de responsabilidades',
        sobre:
          'Um livro-jogo sem texto, em que homens, mulheres, novos e velhos fazem todo o tipo de atividades.',
        disciplinas: 'Português (oralidade), Estudo do Meio, Cidadania',
        conceito: 'Não há tarefas "de menino" ou "de menina".',
        atividade: 'Inventar uma frase para cada imagem formada.',
      },
    ],
  },
  {
    ano: '1',
    tema: 'Partilha, amizade e cooperação',
    livros: [
      {
        nome: 'O Peixe Arco-Íris',
        autoria: 'Marcus Pfister (Kalandraka)',
        temas: 'partilha, vaidade, amizade',
        valores: 'generosidade, humildade',
        sobre: 'Um peixe com escamas brilhantes descobre a alegria de partilhar.',
        disciplinas: 'Português, Matemática, Estudo do Meio, Educação Artística',
        conceito: 'Partilhar aproxima as pessoas.',
        atividade: 'Distribuir escamas de papel e resolver pequenas adições e subtrações.',
        reflexao: 'É preciso dar coisas para ter amigos? Não. Também se partilha tempo e atenção.',
      },
      {
        nome: 'Nadadorzinho',
        autoria: 'Leo Lionni (Kalandraka)',
        temas: 'medo, união, liderança',
        valores: 'cooperação, coragem',
        sobre: 'Um peixinho preto ajuda um cardume vermelho a enfrentar o perigo em conjunto.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística, Educação Física',
        conceito: 'Juntos somos mais fortes.',
        atividade: 'Formar um peixe gigante com carimbos e, depois, com o corpo.',
      },
      {
        nome: 'O Nabo Gigante',
        autoria: 'Alexis Tolstoi e Niamh Sharkey (Livros Horizonte)',
        temas: 'trabalho em equipa, vida no campo',
        valores: 'entreajuda, valor dos mais pequenos',
        sobre: 'Todos puxam um nabo enorme, e até a ajuda mais pequena faz a diferença.',
        disciplinas: 'Português, Matemática, Estudo do Meio, Expressão Dramática',
        conceito: 'Cada contributo conta.',
        atividade: 'Dramatizar a história, ordenar as personagens e plantar sementes.',
      },
    ],
  },
  // 2.º ano
  {
    ano: '2',
    tema: 'Racismo, preconceito e identidade',
    livros: [
      {
        nome: 'Amoras',
        autoria:
          'Emicida, com ilustrações de Aldo Fabrini (edição brasileira: Companhia das Letrinhas)',
        temas: 'identidade negra, representatividade, família',
        valores: 'orgulho em si, autoestima',
        sobre: 'Uma menina reconhece a beleza da sua cor a partir das amoras.',
        disciplinas: 'Português, Estudo do Meio, Música, Cidadania',
        conceito: 'Todas as crianças merecem ver-se nos livros e gostar de quem são.',
        atividade: 'Escrever comparações positivas: "O meu cabelo é como..."',
      },
      {
        nome: 'O Sapo e o Estrangeiro',
        autoria: 'Max Velthuijs (edição brasileira: WMF Martins Fontes)',
        temas: 'preconceito, xenofobia (rejeição de quem vem de fora)',
        valores: 'acolhimento, abertura',
        sobre: 'Um rato chega ao bosque, e alguns animais desconfiam dele sem o conhecerem.',
        disciplinas: 'Português, Cidadania, Expressão Dramática',
        conceito: 'Preconceito é julgar antes de conhecer.',
        atividade: 'Fazer duas colunas, "O que diziam dele" e "O que ele mostrou ser".',
      },
    ],
  },
  {
    ano: '2',
    tema: 'Bullying, exclusão e medo',
    livros: [
      {
        nome: 'O Menino Invisível',
        autoria: 'Trudy Ludwig e Patrice Barton (edição brasileira: Gaudi Editorial)',
        temas: 'exclusão, solidão, amizade',
        valores: 'empatia, inclusão',
        sobre: 'Um menino em quem ninguém repara vai ganhando cor quando alguém o acolhe.',
        disciplinas: 'Português, Educação Artística, Cidadania',
        conceito: 'Ignorar também magoa, e um gesto simples pode mudar o dia de alguém.',
        atividade: 'Colorir uma figura cinzenta, com uma cor por cada gesto de inclusão.',
      },
      {
        nome: 'Eu e o Meu Medo',
        autoria: 'Francesca Sanna',
        temas: 'medo, mudança de país, escola nova',
        valores: 'coragem, confiança',
        sobre: 'Uma menina tem um medo que cresce quando chega a um lugar novo.',
        disciplinas: 'Português, Educação Artística, Cidadania',
        conceito: 'O medo diminui quando o partilhamos.',
        atividade: 'Desenhar um medo, dar-lhe nome e escrever o que o faz encolher.',
      },
    ],
  },
  {
    ano: '2',
    tema: 'Igualdade de género',
    livros: [
      {
        nome: 'Rosa Rebuçado',
        autoria: 'Adela Turin e Nella Bosnia (Kalandraka)',
        temas: 'estereótipos, liberdade',
        valores: 'igualdade, coragem',
        sobre:
          'Numa manada, as elefantas são separadas dos elefantes e obrigadas a viver de forma diferente, até que uma muda tudo.',
        disciplinas: 'Português, Cidadania, Educação Artística',
        conceito: 'Cores e brincadeiras são para todos.',
        atividade:
          'Classificar brinquedos por "gosto" e "não gosto", em vez de "menino" e "menina".',
      },
      {
        nome: 'O Livro dos Porquinhos',
        autoria: 'Anthony Browne (Kalandraka, a partir dos 7 anos)',
        temas: 'tarefas domésticas, família',
        valores: 'responsabilidade, justiça',
        sobre:
          'Uma mãe faz tudo sozinha, até ao dia em que sai de casa e a família percebe a sua falta.',
        disciplinas: 'Português, Matemática, Estudo do Meio, Cidadania',
        conceito: 'Cuidar da casa cabe a todos os que nela vivem.',
        atividade: 'Fazer um gráfico das tarefas e escolher uma nova para assumir.',
        cuidado: 'Não expor a organização da família de cada aluno.',
      },
    ],
  },
  {
    ano: '2',
    tema: 'Diferenças humanas e inclusão',
    livros: [
      {
        nome: 'O Livro Negro das Cores',
        autoria: 'Menena Cottin e Rosana Faría (Bruaá)',
        temas: 'cegueira, sentidos, braille',
        valores: 'inclusão, respeito',
        sobre:
          'As cores são descritas por cheiros, sabores e texturas, com texto em braille e imagens em relevo.',
        disciplinas: 'Estudo do Meio, Português, Educação Artística, Cidadania',
        conceito: 'Há várias formas de conhecer o mundo.',
        atividade: 'Criar uma página tátil e descrever uma cor sem a nomear.',
      },
      {
        nome: 'A História de Ferdinando',
        autoria: 'Munro Leaf e Robert Lawson (Kalandraka)',
        temas: 'ser diferente, paz, pressão do grupo',
        valores: 'autenticidade, não violência',
        sobre: 'Um touro prefere cheirar flores a lutar.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'Ser calmo e sensível também é ser forte.',
        atividade: 'Escrever "Todos esperam que eu..., mas eu gosto de...".',
        cuidado: 'A história envolve uma tourada, tema que divide opiniões.',
      },
      {
        nome: 'Frederico',
        autoria: 'Leo Lionni (Kalandraka)',
        temas: 'arte, trabalho, comunidade',
        valores: 'valorização dos talentos',
        sobre:
          'Enquanto os outros ratos juntam comida, Frederico guarda sol, cores e palavras para o inverno.',
        disciplinas: 'Português (poesia), Estudo do Meio (estações), Educação Artística',
        conceito: 'Cada pessoa contribui à sua maneira.',
        atividade: 'Guardar numa caixa palavras bonitas e criar um poema coletivo.',
      },
    ],
  },
  {
    ano: '2',
    tema: 'Amizade, justiça e liberdade',
    livros: [
      {
        nome: 'A Girafa que Comia Estrelas',
        autoria: 'José Eduardo Agualusa, com ilustrações de Henrique Cayatte (Dom Quixote)',
        temas: 'amizade improvável, sonhos, natureza',
        valores: 'amizade, entreajuda',
        sobre: 'Uma girafa com a cabeça nas nuvens torna-se amiga de uma galinha-do-mato.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística',
        conceito: 'As diferenças podem completar-se.',
        atividade: 'Inventar dois animais opostos e escrever como se ajudam.',
      },
      {
        nome: 'A Grande Fábrica de Palavras',
        autoria: 'Agnès de Lestrade e Valeria Docampo (Paleta de Letras)',
        temas: 'desigualdade, linguagem, afeto',
        valores: 'justiça, valor das palavras',
        sobre:
          'Num país onde é preciso comprar as palavras, um menino com pouco dinheiro quer dizer o que sente.',
        disciplinas: 'Português, Matemática, Cidadania',
        conceito: 'O sentimento vale mais do que a quantidade de palavras.',
        atividade:
          'Abrir uma loja de palavras, com preços, e montar uma mensagem com um orçamento.',
      },
      {
        nome: 'O Lápis Mágico de Malala',
        autoria: 'Malala Yousafzai, com ilustrações de Kerascoët (Presença)',
        temas: 'direito à educação, igualdade',
        valores: 'coragem, justiça',
        sobre: 'Malala conta como sonhava com um lápis mágico e descobriu a força da escrita.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'Ir à escola é um direito que nem todos têm garantido.',
        atividade: 'Escrever "Se eu tivesse um lápis mágico, mudaria...".',
        cuidado: 'Falar da violência de forma simples e sem pormenores.',
      },
      {
        nome: 'O Tesouro',
        autoria: 'Manuel António Pina (Assírio & Alvim)',
        temas: '25 de Abril, ditadura, democracia',
        valores: 'liberdade, responsabilidade',
        sobre: 'Um povo triste, a quem roubaram a liberdade, recupera-a com cravos vermelhos.',
        disciplinas: 'Português, Estudo do Meio, Cidadania, Educação Artística',
        conceito: 'A liberdade é de todos e deve ser cuidada.',
        atividade: 'Fazer cravos de papel com "Sou livre para..." e "Respeito...".',
        nivel:
          'Surge recomendado para o 3.º ano. No 2.º, é melhor ser o professor a ler e explicar.',
      },
    ],
  },
  // 3.º ano
  {
    ano: '3',
    tema: 'Racismo, migração e direitos',
    livros: [
      {
        nome: 'O Autocarro de Rosa Parks',
        autoria: 'Fabrizio Silei e Maurizio Quarello (Dinalivro)',
        temas: 'racismo, segregação (separação das pessoas pela cor da pele)',
        valores: 'coragem, justiça',
        sobre:
          'Um avô conta ao neto o dia em que Rosa Parks se recusou a ceder o lugar no autocarro.',
        disciplinas: 'Português, Estudo do Meio, Cidadania, Expressão Dramática',
        conceito: 'Uma lei pode ser injusta, e é possível lutar pela mudança de forma pacífica.',
        atividade:
          'Colocar a história numa linha do tempo e escrever: "Uma vez, fui corajoso/a quando..."',
        cuidado: 'Explicar que o racismo não acabou nem existe só noutros países.',
      },
      {
        nome: 'Migrantes',
        autoria: 'Issa Watanabe (Orfeu Negro)',
        temas: 'migração, perda, esperança',
        valores: 'solidariedade, dignidade',
        sobre:
          'Um grupo de animais atravessa uma floresta escura à procura de um lugar seguro. A história é contada pelas imagens.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística, Cidadania',
        conceito: 'Por detrás da palavra "migrante" há uma pessoa com uma história.',
        atividade: 'Em grupos, escrever a voz de uma personagem.',
        cuidado: 'Inclui a morte. Ver o livro antes e preparar a conversa.',
      },
      {
        nome: 'Os Direitos das Crianças',
        autoria: 'Luísa Ducla Soares (Porto Editora, a partir dos 6 anos)',
        temas: 'direitos, proteção, educação',
        valores: 'justiça, igualdade',
        sobre: 'Apresenta os direitos que pertencem a todas as crianças.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'Os direitos são de todos e não precisam de ser merecidos.',
        atividade: 'Criar um cartaz para cada direito e apresentá-lo a outra turma.',
      },
    ],
  },
  {
    ano: '3',
    tema: 'Bullying e diferenças humanas',
    livros: [
      {
        nome: 'Somos Todos Milagres',
        autoria: 'R. J. Palacio (Gailivro)',
        temas: 'bullying, aparência, diferença no rosto',
        valores: 'aceitação, empatia',
        sobre:
          'Auggie tem um rosto diferente e deseja que os outros mudem a forma como olham para ele.',
        disciplinas: 'Português, Cidadania, Educação Artística',
        conceito: 'Quem tem de mudar é o olhar, e não a pessoa.',
        atividade:
          'Reescrever frases que magoam e combinar o que faz quem assiste: apoiar, não rir e contar a um adulto.',
      },
      {
        nome: 'O Elefante Diferente',
        autoria: 'Manuela Castro Neves, com ilustrações de Madalena Matoso (Caminho)',
        temas: 'diferença, identidade',
        valores: 'aceitação, humor',
        sobre:
          'Um elefante tem uma tromba invulgarmente comprida e rebelde, que um dia desaparece.',
        disciplinas: 'Português, Matemática (comprimentos), Educação Artística',
        conceito: 'Aquilo que nos distingue faz parte de quem somos.',
        atividade: 'Medir trombas de papel e escrever uma nova aventura.',
      },
    ],
  },
  {
    ano: '3',
    tema: 'Igualdade de género',
    livros: [
      {
        nome: 'Histórias de Adormecer para Raparigas Rebeldes',
        autoria: 'Elena Favilli e Francesca Cavallo (Nuvem de Tinta)',
        temas: 'mulheres na história, sonhos, profissões',
        valores: 'igualdade, determinação',
        sobre: 'Reúne pequenas biografias de mulheres de várias épocas e países.',
        disciplinas: 'Português (biografia), Estudo do Meio, Inglês, Cidadania',
        conceito: 'O talento e os sonhos não dependem do género.',
        atividade:
          'Escolher uma mulher, criar um cartão biográfico e apresentá-la na primeira pessoa.',
        cuidado: 'Escolher antes as biografias, pois algumas tocam em temas mais duros.',
      },
    ],
  },
  {
    ano: '3',
    tema: 'Amizade, família e empatia',
    livros: [
      {
        nome: 'A Menina do Mar',
        autoria: 'Sophia de Mello Breyner Andresen (Porto Editora)',
        temas: 'amizade, curiosidade, mar',
        valores: 'respeito por mundos diferentes, lealdade',
        sobre:
          'Um rapaz da terra e uma menina que vive no mar tornam-se amigos e partilham o que conhecem.',
        disciplinas: 'Português, Estudo do Meio, Música, Educação Artística',
        conceito: 'Podemos ser amigos de quem vive de forma muito diferente.',
        atividade: 'Escolher 3 objetos para explicar a terra a quem nunca a viu.',
      },
      {
        nome: 'O Beijo da Palavrinha',
        autoria: 'Mia Couto, com ilustrações de Danuta Wojciechowska (Caminho)',
        temas: 'doença, morte, pobreza, imaginação',
        valores: 'amor entre irmãos, ternura',
        sobre: 'Um menino usa a palavra "mar" para levar o mar à irmã doente, que nunca o viu.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística, EMRC',
        conceito: 'As palavras podem dar conforto.',
        atividade: 'Escolher uma palavra e descobrir o que cada letra faz lembrar.',
        cuidado:
          'Trata a morte de uma criança. Evitar ou preparar muito bem se houver um luto recente na turma.',
      },
      {
        nome: 'O Gigante Egoísta',
        autoria: 'Oscar Wilde (muitas vezes editado com O Príncipe Feliz)',
        temas: 'egoísmo, partilha, mudança',
        valores: 'generosidade, arrependimento',
        sobre: 'Um gigante proíbe as crianças de brincar no seu jardim, e o inverno instala-se.',
        disciplinas: 'Português, Estudo do Meio, Expressão Dramática, EMRC',
        conceito: 'É possível reconhecer um erro e mudar.',
        atividade: 'Criar o "antes e depois" do jardim e do gigante.',
        cuidado: 'O final tem simbolismo cristão e fala da morte.',
      },
    ],
  },
  {
    ano: '3',
    tema: 'Ambiente e paz',
    livros: [
      {
        nome: 'A Árvore Generosa',
        autoria: 'Shel Silverstein (Bruaá)',
        temas: 'natureza, dar e receber',
        valores: 'gratidão, equilíbrio',
        sobre: 'Uma árvore dá tudo o que tem a um rapaz, ao longo da vida dele.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'Gostar de alguém também é respeitar os seus limites.',
        atividade:
          'Debater: "O rapaz foi justo com a árvore?" e escrever uma carta de agradecimento.',
      },
      {
        nome: 'A Maior Flor do Mundo',
        autoria: 'José Saramago, com ilustrações de João Caetano (Caminho)',
        temas: 'natureza, esforço, crescimento',
        valores: 'persistência, cuidado',
        sobre: 'Um menino faz um grande esforço para salvar uma flor murcha.',
        disciplinas: 'Português, Estudo do Meio, Matemática, Cidadania',
        conceito: 'Um gesto pequeno pode ter um grande efeito.',
        atividade:
          'Plantar, medir o crescimento e fazer um gráfico. Reescrever a história por palavras próprias.',
      },
      {
        nome: 'O Inimigo',
        autoria: 'Davide Calì e Serge Bloch',
        temas: 'guerra, medo, propaganda (mensagens feitas para convencer)',
        valores: 'paz, humanidade',
        sobre: 'Dois soldados, cada um no seu buraco, imaginam o outro como um monstro.',
        disciplinas: 'Português, Estudo do Meio, Cidadania',
        conceito: 'É mais fácil odiar quem não conhecemos.',
        atividade: 'Comparar "o que me disseram dele" e "o que descobri".',
        cuidado: 'Atenção a alunos que viveram a guerra ou têm família nessa situação.',
      },
    ],
  },
  // 4.º ano
  {
    ano: '4',
    tema: 'Racismo, refugiados e direitos humanos',
    livros: [
      {
        nome: 'Nelson Mandela',
        autoria: 'María Isabel Sánchez Vegara, com ilustrações de Alison Hawkins (Nuvem de Letras)',
        temas: 'racismo, apartheid (sistema que separava as pessoas pela cor da pele)',
        valores: 'justiça, perdão, persistência',
        sobre:
          'Biografia ilustrada do homem que lutou contra o racismo na África do Sul e se tornou presidente.',
        disciplinas: 'Português (biografia), Estudo do Meio, Inglês, Cidadania',
        conceito: 'O racismo pode estar nas pessoas e também nas leis.',
        atividade:
          'Criar uma linha do tempo e escrever um discurso de um minuto por uma causa justa.',
      },
      {
        nome: 'O Rapaz ao Fundo da Sala',
        autoria: 'Onjali Q. Raúf (Booksmile)',
        temas: 'refugiados, preconceito, bullying',
        valores: 'amizade, solidariedade',
        sobre:
          'Quatro crianças tentam aproximar-se de Ahmet, o novo colega, e descobrem que é refugiado e está separado da família.',
        disciplinas: 'Português, Estudo do Meio (mapas), Cidadania',
        conceito: 'Acolher é ter curiosidade sem invadir.',
        atividade: 'Criar um guia de boas-vindas da turma, em várias línguas.',
        formato: 'Livro longo, ideal para ler por capítulos.',
      },
      {
        nome: 'A Inspiradora História de Aristides',
        autoria: 'Elizabeth Brown',
        temas: 'Segunda Guerra Mundial, refugiados, desobediência',
        valores: 'coragem, consciência',
        sobre:
          'Conta como o cônsul português Aristides de Sousa Mendes deu vistos a refugiados, contra as ordens de Salazar.',
        disciplinas: 'Estudo do Meio (História), Português, Cidadania, EMRC',
        conceito: 'Fazer o que é certo pode ter um preço.',
        atividade: 'Debater o dilema: "Obedecer à ordem ou ajudar as pessoas?"',
        cuidado: 'Falar do Holocausto com verdade, mas sem imagens nem pormenores violentos.',
      },
    ],
  },
  {
    ano: '4',
    tema: 'Bullying e diferenças humanas',
    livros: [
      {
        nome: 'Wonder - Milagre',
        autoria: 'R. J. Palacio',
        temas: 'bullying, diferença no rosto, escola nova',
        valores: 'bondade, aceitação',
        sobre:
          'Auggie, um menino com uma diferença no rosto, vai à escola pela primeira vez. A história é contada por várias personagens.',
        disciplinas: 'Português, Cidadania, Expressão Dramática',
        conceito: 'Quem assiste ao bullying também faz uma escolha.',
        atividade: 'Reescrever uma cena do ponto de vista de outra personagem.',
        formato: 'É um livro extenso. No 4.º ano, é melhor ser o professor a ler excertos.',
      },
      {
        nome: 'Matilda',
        autoria: 'Roald Dahl (Oficina do Livro, a partir dos 10 anos)',
        temas: 'injustiça, leitura, abuso de poder',
        valores: 'inteligência, coragem, amor pelos livros',
        sobre:
          'Uma menina brilhante, desvalorizada pela família, enfrenta uma diretora cruel e encontra apoio numa professora.',
        disciplinas: 'Português, Matemática, Cidadania, Expressão Dramática',
        conceito:
          'As crianças merecem ser respeitadas e devem pedir ajuda a um adulto de confiança.',
        atividade: 'Criar a estante da Matilda, com recomendações da turma.',
        cuidado: 'Há adultos que maltratam crianças, ainda que num tom de humor.',
      },
      {
        nome: 'O Veado Florido',
        autoria: 'António Torrado (edição recente: Asa, com ilustrações de Cristina Valadas)',
        temas: 'diferença, liberdade, natureza',
        valores: 'respeito, sensibilidade',
        sobre: 'Um veado raro e maravilhoso desperta o desejo de o possuir.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística',
        conceito: 'Admirar não é ser dono.',
        atividade:
          'Debater se os animais selvagens devem viver em cativeiro e criar um veado com materiais naturais.',
      },
    ],
  },
  {
    ano: '4',
    tema: 'Igualdade de género',
    livros: [
      {
        nome: '100 Mulheres Imigrantes Que Mudaram o Mundo',
        autoria: 'Elena Favilli (Nuvem de Tinta, terceiro volume de Raparigas Rebeldes)',
        temas: 'igualdade, migração, profissões',
        valores: 'determinação, coragem',
        sobre: 'Reúne pequenas biografias de mulheres que mudaram de país e se destacaram.',
        disciplinas: 'Português, Estudo do Meio, Matemática (dados), Inglês',
        conceito: 'Quem chega a um país também o enriquece.',
        atividade: 'Marcar os percursos num mapa e entrevistar uma mulher da comunidade.',
      },
    ],
  },
  {
    ano: '4',
    tema: 'Amizade, promessas e responsabilidade',
    livros: [
      {
        nome: 'História de Uma Gaivota e do Gato Que a Ensinou a Voar',
        autoria: 'Luis Sepúlveda (Porto Editora)',
        temas: 'amizade entre diferentes, poluição, crescimento',
        valores: 'lealdade, entreajuda',
        sobre:
          'O gato Zorbas promete a uma gaivota, vítima de uma maré negra, cuidar do seu ovo e ensinar a cria a voar.',
        disciplinas: 'Português, Estudo do Meio, Cidadania, Educação Artística',
        conceito:
          'Gostar de quem é diferente é mais difícil e mais rico do que gostar de quem é igual.',
        atividade:
          'Fazer a experiência do óleo na água com uma pena e escrever uma promessa possível de cumprir.',
      },
      {
        nome: 'A Fada Oriana',
        autoria: 'Sophia de Mello Breyner Andresen (Porto Editora)',
        temas: 'promessa, vaidade, natureza',
        valores: 'responsabilidade, humildade',
        sobre:
          'Uma fada encarregada de cuidar da floresta esquece os seus deveres ao encantar-se com a própria beleza.',
        disciplinas: 'Português, Estudo do Meio, Expressão Dramática, EMRC',
        conceito: 'As nossas escolhas têm efeito nos outros.',
        atividade: 'Fazer um mapa de consequências: "O que aconteceu a quem dependia dela?"',
      },
      {
        nome: 'O Principezinho',
        autoria: 'Antoine de Saint-Exupéry (várias edições)',
        temas: 'amizade, solidão, perda',
        valores: 'cuidado, responsabilidade',
        sobre: 'Um menino de um pequeno planeta viaja e aprende o que é criar laços.',
        disciplinas: 'Português, Estudo do Meio (planetas), Educação Artística',
        conceito: 'O que tem mais valor nem sempre se vê.',
        atividade:
          'Inventar um planeta, o seu habitante e aquilo que ele ainda precisa de aprender.',
      },
    ],
  },
  {
    ano: '4',
    tema: 'Partilha, ambiente e gratidão',
    livros: [
      {
        nome: 'O Segredo do Rio',
        autoria: 'Miguel Sousa Tavares (Porto Editora, indicado para o 4.º e o 5.º ano)',
        temas: 'amizade, natureza, dificuldades da família',
        valores: 'lealdade, respeito pela natureza',
        sobre:
          'Um rapaz que vive junto a um rio faz amizade com um peixe, e essa amizade é posta à prova.',
        disciplinas: 'Português, Estudo do Meio, Educação Artística',
        conceito: 'Às vezes, é preciso escolher entre duas coisas importantes.',
        atividade: 'Investigar um rio da região e criar um cartaz de proteção.',
      },
      {
        nome: 'A Noite de Natal',
        autoria:
          'Sophia de Mello Breyner Andresen, com ilustrações de Jorge Nesbitt (Porto Editora)',
        temas: 'Natal, pobreza, desigualdade',
        valores: 'partilha, compaixão',
        sobre:
          'Joana lembra-se do amigo Manuel, que não terá presentes, e decide partilhar o que tem.',
        disciplinas: 'Português, Cidadania, EMRC, Música',
        conceito: 'A solidariedade trata o outro como igual, e não como inferior.',
        atividade: 'Organizar um gesto solidário durante o ano, e não só no Natal.',
      },
      {
        nome: 'O Homem que Plantava Árvores',
        autoria: 'Jean Giono (várias edições, a partir dos 9 ou 10 anos)',
        temas: 'ambiente, paciência, esperança',
        valores: 'persistência, generosidade',
        sobre: 'Um pastor planta árvores, dia após dia, e transforma uma região deserta.',
        disciplinas: 'Estudo do Meio, Português, Matemática, Cidadania',
        conceito: 'Podemos fazer o bem sem esperar aplauso.',
        atividade:
          'Plantar uma árvore e calcular: se plantássemos 10 por semana, quantas seriam em 52 semanas? (520)',
      },
    ],
  },
  // 5.º ano
  {
    ano: '5',
    tema: 'Racismo, preconceito e direitos humanos',
    livros: [
      {
        nome: 'O Leão por Cima da Porta',
        autoria: 'Onjali Q. Raúf (Booksmile, a partir dos 9 anos)',
        temas: 'racismo, xenofobia, heróis esquecidos',
        valores: 'orgulho nas origens, justiça',
        sobre:
          'Leo e Sangeeta são discriminados pelas suas origens. Um nome numa placa leva-os a procurar heróis de guerra que a História esqueceu.',
        disciplinas: 'Português, História e Geografia de Portugal, Inglês, Cidadania',
        conceito: 'A História também depende de quem a conta.',
        atividade: 'Investigar uma figura pouco conhecida e criar uma placa em sua homenagem.',
      },
      {
        nome: 'Rubra, a Árvore dos Desejos',
        autoria: 'Katherine Applegate (Fábula)',
        temas: 'intolerância, imigração, vizinhança',
        valores: 'acolhimento, coragem',
        sobre:
          'Uma árvore centenária, onde as pessoas prendem desejos, tenta ajudar quando a chegada de uma nova família divide o bairro.',
        disciplinas: 'Português, Ciências Naturais, Educação Visual, Cidadania',
        conceito: 'O silêncio perante a injustiça também tem efeitos.',
        atividade: 'Criar uma árvore de desejos para a comunidade e escolher um para concretizar.',
        nivel: 'Uma loja indica-o a partir dos 12 anos. Ler antes e acompanhar a leitura.',
      },
      {
        nome: 'O Diário de Anne Frank: Diário Gráfico',
        autoria: 'Anne Frank, Ari Folman e David Polonsky (Porto Editora)',
        temas: 'Holocausto, antissemitismo (ódio aos judeus), adolescência',
        valores: 'dignidade, esperança, memória',
        sobre:
          'Adaptação em banda desenhada do diário de uma jovem judia escondida durante a Segunda Guerra Mundial.',
        disciplinas: 'Português (diário), Educação Visual, Cidadania',
        conceito: 'O preconceito, quando é aceite, pode levar à violência extrema.',
        atividade: 'Escrever uma página de diário, com a opção de não a mostrar a ninguém.',
        cuidado:
          'Inclui temas do corpo e da adolescência e acontecimentos muito duros. É melhor escolher excertos e informar as famílias.',
      },
    ],
  },
  {
    ano: '5',
    tema: 'Igualdade de género e direito à educação',
    livros: [
      {
        nome: 'Eu Sou Malala (edição juvenil)',
        autoria: 'Malala Yousafzai e Patricia McCormick (Presença)',
        temas: 'educação, direitos das raparigas, violência',
        valores: 'coragem, igualdade',
        sobre: 'Malala conta a sua infância no Paquistão e a luta pelo direito de ir à escola.',
        disciplinas: 'Português, Inglês, História e Geografia de Portugal, Cidadania',
        conceito: 'Uma voz pode defender os direitos de muitos.',
        atividade:
          'Preparar um discurso de dois minutos sobre um direito que precisa de ser defendido.',
        cuidado:
          'Relata um atentado. Não associar a violência de um grupo a toda uma religião ou povo.',
      },
    ],
  },
  {
    ano: '5',
    tema: 'Bullying e respeito pelas diferenças',
    livros: [
      {
        nome: 'Eu, Pedro Palito',
        autoria: 'Maria Teresa Maia Gonzalez (Porto Editora)',
        temas: 'bullying, aparência, amizade',
        valores: 'autoestima, respeito',
        sobre: 'Uma história em que o respeito pelas diferenças e a amizade vencem o bullying.',
        disciplinas: 'Português, Cidadania, EMRC, Educação Física',
        conceito: 'Uma alcunha pode ser uma agressão.',
        atividade:
          'Criar um "contrato de turma" sobre a forma como nos tratamos, também nos grupos de mensagens.',
      },
      {
        nome: 'Bullying: Guia de Sobrevivência',
        autoria: 'Aija Mayrock (Booksmile, a partir dos 10 anos)',
        temas: 'bullying, cyberbullying, pedir ajuda',
        valores: 'coragem, confiança',
        sobre: 'Um guia prático dirigido aos jovens, escrito por quem passou por essa experiência.',
        disciplinas: 'Cidadania, TIC, Português',
        conceito: 'A culpa nunca é da vítima.',
        atividade:
          'Transformar conselhos em cartazes ou vídeos e criar uma lista de adultos a quem pedir ajuda.',
      },
      {
        nome: 'O Príncipe Nabo',
        autoria: 'Ilse Losa (Porto Editora, indicado para o 5.º ano)',
        temas: 'arrogância, troça, aparência',
        valores: 'humildade, respeito',
        sobre:
          'Peça de teatro em que um rei, cansado dos caprichos da filha, decide dar-lhe uma lição.',
        disciplinas: 'Português (texto dramático), Educação Visual, Educação Musical',
        conceito: 'Troçar dos outros diz mais sobre quem troça.',
        atividade:
          'Encenar uma cena e debater: "O castigo da princesa foi justo? Havia outra forma de ela aprender?"',
      },
    ],
  },
  {
    ano: '5',
    tema: 'Família e crescimento',
    livros: [
      {
        nome: 'Rosa, Minha Irmã Rosa',
        autoria: 'Alice Vieira (Caminho)',
        temas: 'ciúmes, irmãos, família',
        valores: 'afeto, partilha',
        sobre: 'Mariana deixa de ser filha única e aprende a viver com a chegada de uma irmã.',
        disciplinas: 'Português, Cidadania, EMRC',
        conceito: 'Sentir ciúmes é normal, e o amor não se divide: cresce.',
        atividade: 'Escrever uma carta de Mariana à irmã, para ler dez anos depois.',
      },
      {
        nome: 'O Rapaz de Bronze',
        autoria: 'Sophia de Mello Breyner Andresen (Porto Editora, indicado para o 5.º ano)',
        temas: 'vaidade, natureza, imaginação',
        valores: 'autenticidade, respeito pela natureza',
        sobre:
          'Num jardim, uma estátua ganha vida à noite e reina sobre as plantas. Florinda descobre esse mundo mágico.',
        disciplinas: 'Português, Ciências Naturais, Educação Visual, Educação Musical',
        conceito: 'O valor de cada ser não depende da aparência nem do estatuto.',
        atividade: 'Associar flores da história a formas de ser e criar um herbário ilustrado.',
      },
    ],
  },
  {
    ano: '5',
    tema: 'Ambiente, bondade e superação',
    livros: [
      {
        nome: 'A Vida Mágica da Sementinha',
        autoria: 'Alves Redol (Caminho)',
        temas: 'ciclo do trigo, trabalho, natureza',
        valores: 'esforço, valorização de quem trabalha a terra',
        sobre: 'Acompanha a história de uma semente de trigo.',
        disciplinas: 'Português, Ciências Naturais, História e Geografia de Portugal',
        conceito: 'Por detrás de um pão há o trabalho de muitas pessoas.',
        atividade:
          'Germinar trigo, registar o crescimento e traçar o percurso "da semente ao pão".',
      },
      {
        nome: 'A Viúva e o Papagaio',
        autoria: 'Virginia Woolf (várias edições, indicado para o 5.º ano)',
        temas: 'bondade com os animais, avareza',
        valores: 'compaixão, gratidão',
        sobre: 'A Sra. Gage recebe uma herança em ruínas e um papagaio que esconde um segredo.',
        disciplinas: 'Português, Inglês, Ciências Naturais, Cidadania',
        conceito: 'A bondade verdadeira não espera recompensa.',
        atividade:
          'Recontar a história do ponto de vista do papagaio e recolher bens para uma associação de animais.',
      },
      {
        nome: 'O Rapaz que Prendeu o Vento',
        autoria: 'William Kamkwamba e Bryan Mealer (Presença)',
        temas: 'pobreza, fome, ciência, energia',
        valores: 'persistência, criatividade',
        sobre:
          'História real de um rapaz do Malawi que construiu um moinho de vento com materiais improvisados.',
        disciplinas:
          'Ciências Naturais, Educação Tecnológica, Matemática, História e Geografia de Portugal, Português',
        conceito: 'O conhecimento pode transformar uma comunidade.',
        atividade:
          'Construir um cata-vento com reciclados, testar vários formatos de pás e registar os resultados.',
        formato: 'Esta edição não é juvenil. É melhor ser o professor a ler excertos.',
      },
    ],
  },
];
