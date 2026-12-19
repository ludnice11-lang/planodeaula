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
];
