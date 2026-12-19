// Um ponto da lista: o nome fica a negrito
interface Ponto {
  nome?: string;
  texto: string;
}

// Uma área a observar na criança
interface Area {
  nome: string;
  observar: string;
  comecar?: string;
  exemplos?: string[];
}

// Uma frase a evitar e outra melhor
interface Troca {
  evitar: string;
  preferir: string;
}

// Cada secção é um cartão branco. O "?" quer dizer que pode faltar
interface Seccao {
  titulo: string;
  pontos?: Ponto[];
  areas?: Area[];
  trocas?: Troca[];
  modelo?: string[];
  nota?: string;
}

interface TextoRelatorio {
  // Igual ao endereço em salas.ts
  sala: string;
  introducao?: string;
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
  {
    sala: 'sala-1-ano',
    introducao:
      'Entre os 12 e os 24 meses, a criança começa a andar, a dizer as primeiras palavras e a querer fazer sozinha. O relatório deve mostrar essas conquistas e a forma como cada criança as vive.',
    seccoes: [
      {
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Relatório de Apreciação: Sala de 1 Ano' },
          { texto: 'Já Sei, Já Consigo!' },
          { texto: 'Um Ano de Descobertas' },
          { texto: 'A Caminho da Autonomia' },
          { texto: 'Primeiros Passos, Primeiras Palavras' },
        ],
      },
      {
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, idade em meses, sala, período e educador(a). Vai no cabeçalho.',
          },
          {
            nome: 'Introdução',
            texto: 'adaptação ou regresso à sala, bem-estar e forma de ser. Ocupa 1 parágrafo.',
          },
          {
            nome: 'Desenvolvimento',
            texto: 'observações por área, com exemplos. Ocupa 1 parágrafo curto por área.',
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
          {
            nome: 'Criança que já frequentava a creche',
            texto: '"O/A [Nome] regressou à creche com..."',
          },
          { nome: 'Criança nova', texto: '"Nos primeiros dias na sala de 1 ano, o/a [Nome]..."' },
          { nome: 'Pela forma de ser', texto: '"O/A [Nome] é uma criança..."' },
          { nome: 'Pela autonomia', texto: '"Cada vez mais autónomo/a, o/a [Nome] gosta de..."' },
          {
            nome: 'Pela evolução',
            texto: '"Desde o início do ano, são visíveis progressos em..."',
          },
        ],
      },
      {
        titulo: 'Áreas a observar',
        areas: [
          {
            nome: 'Adaptação e bem-estar',
            observar: 'chegada, despedida da família, segurança na sala, objeto de conforto.',
            exemplos: [
              '"Despede-se da família com tranquilidade e procura logo um brinquedo."',
              '"Por vezes, ainda chora na despedida, mas acalma-se com o colo do adulto."',
            ],
          },
          {
            nome: 'Relações e emoções',
            observar:
              'ligação aos adultos, interesse pelos colegas, partilha, frustração, carinho.',
            exemplos: [
              '"Brinca ao lado dos colegas e começa a imitar as suas ações."',
              '"Está a aprender a esperar e a partilhar, com a ajuda do adulto."',
              '"Demonstra carinho por meio de abraços e sorrisos."',
            ],
          },
          {
            nome: 'Movimento',
            observar: 'andar, baixar-se, subir, empurrar, dançar, chutar uma bola.',
            exemplos: [
              '"Já anda sozinho/a e explora a sala com confiança."',
              '"Dá passos com apoio e mostra vontade de andar sozinho/a."',
              '"Sobe pequenos obstáculos e gosta de empurrar carrinhos."',
            ],
          },
          {
            nome: 'Motricidade fina (movimentos pequenos das mãos)',
            observar: 'empilhar, encaixar, rasgar, folhear, segurar lápis grossos.',
            exemplos: [
              '"Empilha blocos e diverte-se a derrubá-los."',
              '"Faz os primeiros riscos no papel e observa as marcas que deixa."',
            ],
          },
          {
            nome: 'Comunicação e linguagem',
            observar:
              'palavras, gestos, apontar, compreensão de pedidos simples, interesse por histórias.',
            exemplos: [
              '"Aponta para o que deseja e já diz palavras como..."',
              '"Compreende pedidos simples, como \'vai buscar a bola\'."',
              '"Identifica imagens conhecidas nos livros."',
            ],
          },
          {
            nome: 'Brincadeira e descoberta',
            observar:
              'explorar, encher e esvaziar, procurar objetos escondidos, primeiros jogos de faz de conta.',
            exemplos: [
              '"Gosta de encher e esvaziar recipientes."',
              '"Começa a brincar ao faz de conta, a dar de comer ao boneco."',
            ],
          },
          {
            nome: 'Música, arte e sentidos',
            observar: 'dança, gestos das canções, tintas, massas, água e elementos naturais.',
            exemplos: [
              '"Reconhece as canções da sala e acompanha-as com gestos."',
              '"Mostrou alguma reserva no primeiro contacto com a tinta e, aos poucos, passou a explorá-la."',
            ],
          },
          {
            nome: 'Rotinas e autonomia',
            observar: 'comer, beber, dormir, higiene, vestir, arrumar.',
            exemplos: [
              '"Usa a colher com ajuda e bebe pelo copo."',
              '"Colabora ao vestir-se, esticando os braços e as pernas."',
              '"Ajuda a arrumar os brinquedos quando o adulto pede."',
            ],
          },
        ],
      },
      {
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'curioso/a, ativo/a, determinado/a, observador/a, carinhoso/a, bem-disposto/a, persistente, reservado/a.',
          },
          {
            nome: 'Verbos',
            texto: 'imita, aponta, empilha, experimenta, colabora, repete, escolhe, reconhece.',
          },
          {
            nome: 'Evolução',
            texto: 'já consegue, começa a, com apoio, sem ajuda, com mais confiança, ao seu ritmo.',
          },
        ],
      },
      {
        titulo: 'Como falar de momentos desafiantes',
        trocas: [
          {
            evitar: '"Faz birras."',
            preferir: '"Expressa a frustração com intensidade e acalma-se com o apoio do adulto."',
          },
          {
            evitar: '"Morde os colegas."',
            preferir:
              '"Por vezes, morde quando está frustrado/a. Estamos a ajudá-lo/a a comunicar de outra forma."',
          },
          { evitar: '"Não partilha."', preferir: '"Está a aprender a esperar pela sua vez."' },
          {
            evitar: '"Ainda não fala."',
            preferir: '"Comunica por gestos e sons, que acompanhamos com palavras."',
          },
          {
            evitar: '"É teimoso/a."',
            preferir: '"Mostra vontade própria e gosta de fazer escolhas."',
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          { nome: 'Conquistas', texto: '"Neste período, destacamos a conquista de..."' },
          {
            nome: 'Próximos passos',
            texto:
              '"Continuaremos a incentivar a linguagem através de histórias, canções e conversas."',
          },
          {
            nome: 'Autonomia',
            texto: '"Vamos continuar a dar-lhe tempo para experimentar e fazer sozinho/a."',
          },
          {
            nome: 'Família',
            texto: '"Agradecemos a parceria, essencial para o crescimento do/a [Nome]."',
          },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'O/A [Nome], de [idade] meses, é uma criança [duas características]. Na sala de 1 ano, mostra-se [adaptação] e procura [pessoa, espaço ou objeto].',
          'Na relação com os colegas, [o que se observou]. Quanto ao movimento, [conquista]. Comunica através de [palavras ou gestos] e compreende [exemplo].',
          'Nas brincadeiras, prefere [interesse] e já consegue [ação]. Gosta também de [música, histórias ou pintura].',
          'Nas rotinas, [refeições, sono e higiene], mostrando mais autonomia em [exemplo].',
          'Destacamos [principal conquista]. Continuaremos a apoiar [próximo passo], respeitando o seu ritmo. Agradecemos à família [mensagem].',
        ],
      },
    ],
    cuidados: [
      {
        nome: 'Dar exemplos concretos',
        texto: '"Empilha quatro blocos" diz mais do que "Tem boa motricidade".',
      },
      {
        nome: 'Respeitar os ritmos',
        texto: 'nesta idade, há grandes diferenças no andar e no falar. Não comparar crianças.',
      },
      {
        nome: 'Não sugerir diagnósticos',
        texto:
          'registar o que se observa e conversar primeiro com a família sobre as preocupações.',
      },
      {
        nome: 'Evitar textos iguais',
        texto: 'incluir uma preferência, uma palavra ou um momento próprio de cada criança.',
      },
      { nome: 'Proteger a privacidade', texto: 'não referir o nome de outras crianças.' },
    ],
    verificar: [
      'O nome, a idade em meses e as datas estão certos?',
      'Cada área tem um exemplo real?',
      'As dificuldades estão descritas com respeito e com o apoio dado?',
      'Há próximos passos?',
      'O texto foi relido por outra pessoa?',
    ],
  },
  {
    sala: 'sala-2-anos',
    introducao:
      'Entre os 24 e os 36 meses, a criança fala cada vez mais, brinca ao faz de conta e quer afirmar a sua vontade. O relatório deve mostrar como comunica, se relaciona e conquista autonomia.',
    seccoes: [
      {
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Relatório de Apreciação: Sala dos 2 Anos' },
          { texto: 'Eu Sou Capaz!' },
          { texto: 'Crescer a Brincar' },
          { texto: 'As Minhas Palavras e Descobertas' },
          { texto: 'Pequenos Exploradores' },
        ],
      },
      {
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, idade, sala, período e educador(a). Vai no cabeçalho.',
          },
          {
            nome: 'Introdução',
            texto: 'integração no grupo, bem-estar e forma de ser. Ocupa 1 parágrafo.',
          },
          {
            nome: 'Desenvolvimento',
            texto: 'observações por área, com exemplos. Ocupa 1 parágrafo curto por área.',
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
          { nome: 'Pela integração', texto: '"O/A [Nome] está bem integrado/a no grupo e..."' },
          { nome: 'Pela forma de ser', texto: '"O/A [Nome] é uma criança comunicativa, que..."' },
          {
            nome: 'Pela autonomia',
            texto: '"\'Eu faço sozinho/a!\' é uma das frases que melhor descreve..."',
          },
          {
            nome: 'Pelos interesses',
            texto: '"Nas brincadeiras, o/a [Nome] revela especial interesse por..."',
          },
          { nome: 'Pela evolução', texto: '"Ao longo destes meses, o/a [Nome] tem vindo a..."' },
        ],
      },
      {
        titulo: 'Áreas a observar',
        areas: [
          {
            nome: 'Adaptação e bem-estar',
            observar: 'chegada, segurança, participação na vida da sala, reação a mudanças.',
            exemplos: [
              '"Chega bem-disposto/a e escolhe logo uma brincadeira."',
              '"Perante situações novas, observa primeiro e participa quando se sente seguro/a."',
            ],
          },
          {
            nome: 'Relações e emoções',
            observar:
              'amizades, partilha, espera, empatia, regras, forma de lidar com a frustração.',
            exemplos: [
              '"Procura os colegas para brincar e já revela algumas preferências."',
              '"Começa a dar nome ao que sente, dizendo que está triste ou zangado/a."',
              '"Consola os colegas quando os vê chorar."',
            ],
          },
          {
            nome: 'Identidade e autonomia',
            observar:
              'dizer o nome, reconhecer os seus pertences, fazer escolhas, afirmar a vontade.',
            exemplos: [
              '"Reconhece o seu cabide e arruma a mochila com ajuda."',
              '"Gosta de escolher e expressa com clareza o que quer."',
            ],
          },
          {
            nome: 'Movimento',
            observar: 'correr, saltar, trepar, equilibrar-se, lançar e chutar.',
            exemplos: [
              '"Corre com segurança e começa a saltar com os dois pés."',
              '"Sobe e desce degraus com apoio."',
            ],
          },
          {
            nome: 'Motricidade fina (movimentos pequenos das mãos)',
            observar: 'encaixes, enfiamentos, rasgagem, colagem, modelagem, riscos e círculos.',
            exemplos: [
              '"Faz enfiamentos com peças grandes e completa puzzles simples."',
              '"Rasga e cola papel com crescente precisão."',
            ],
          },
          {
            nome: 'Comunicação e linguagem',
            observar:
              'vocabulário, pequenas frases, perguntas, compreensão, interesse por histórias.',
            exemplos: [
              '"Constrói pequenas frases, como \'quero mais água\'."',
              '"Faz perguntas e conta pequenos acontecimentos do seu dia."',
              '"Escuta histórias curtas e antecipa partes que já conhece."',
            ],
          },
          {
            nome: 'Brincadeira e faz de conta',
            observar: 'imitação do quotidiano, criação de personagens, brincadeira com os outros.',
            exemplos: [
              '"Na área da casinha, cozinha, cuida dos bonecos e imita conversas ao telefone."',
              '"Transforma objetos: um bloco pode ser um telefone ou um carro."',
            ],
          },
          {
            nome: 'Descoberta do mundo',
            observar:
              'cores, tamanhos, quantidades, animais, natureza, relações de causa e efeito.',
            exemplos: [
              '"Agrupa objetos por cor ou tamanho."',
              '"No exterior, observa os insetos e recolhe folhas com entusiasmo."',
            ],
          },
          {
            nome: 'Música e expressão artística',
            observar: 'canções, dança, instrumentos, pintura, modelagem.',
            exemplos: [
              '"Canta partes das canções e acompanha-as com gestos."',
              '"Explora a tinta com as mãos e fala sobre o que criou."',
            ],
          },
          {
            nome: 'Rotinas e cuidados pessoais',
            observar: 'refeições, sono, higiene, vestir e despir, desfralde.',
            exemplos: [
              '"Come sozinho/a com a colher e começa a usar o garfo."',
              '"Lava as mãos com orientação do adulto."',
              '"O processo de desfralde decorre ao seu ritmo, em articulação com a família."',
            ],
          },
        ],
      },
      {
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'comunicativo/a, imaginativo/a, curioso/a, independente, sensível, enérgico/a, decidido/a, atento/a.',
          },
          {
            nome: 'Verbos',
            texto: 'nomeia, pergunta, constrói, imagina, escolhe, partilha, participa, recria.',
          },
          {
            nome: 'Evolução',
            texto:
              'já é capaz de, com crescente autonomia, com orientação, de forma espontânea, tem vindo a.',
          },
          {
            nome: 'Ligação entre ideias',
            texto: 'para além disso, do mesmo modo, por outro lado, neste momento.',
          },
        ],
      },
      {
        titulo: 'Como falar de momentos desafiantes',
        trocas: [
          {
            evitar: '"Faz muitas birras."',
            preferir:
              '"Está a aprender a lidar com a frustração e acalma-se com o apoio do adulto."',
          },
          {
            evitar: '"É desobediente."',
            preferir: '"Afirma a sua vontade e está a compreender as regras do grupo."',
          },
          {
            evitar: '"Bate nos colegas."',
            preferir:
              '"Em situações de conflito, por vezes reage com o corpo. Incentivamos o uso das palavras."',
          },
          {
            evitar: '"Fala mal."',
            preferir:
              '"Comunica com intenção, e continuamos a apoiar o alargamento do vocabulário."',
          },
          {
            evitar: '"Não para quieto/a."',
            preferir: '"É uma criança ativa, que prefere propostas com movimento."',
          },
          {
            evitar: '"Ainda usa fralda."',
            preferir: '"Está a iniciar o desfralde, respeitando os seus sinais."',
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          {
            nome: 'Conquistas',
            texto: '"Destacamos, neste período, a evolução na linguagem e na autonomia."',
          },
          {
            nome: 'Próximos passos',
            texto: '"Continuaremos a promover momentos de partilha e de brincadeira em grupo."',
          },
          {
            nome: 'Transição',
            texto: '"Sentimos o/a [Nome] confiante para os desafios da próxima etapa."',
          },
          {
            nome: 'Família',
            texto: '"Agradecemos a colaboração e a confiança no nosso trabalho."',
          },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'O/A [Nome], de [idade], é uma criança [duas características]. Está [integração no grupo] e mostra-se [bem-estar].',
          'Na relação com os colegas, [o que se observou]. Perante a frustração, [reação e apoio]. Expressa-se através de [palavras ou frases] e gosta de [histórias, conversas ou canções].',
          'Nas brincadeiras, prefere [área ou jogo], onde [exemplo de faz de conta]. A nível motor, já [conquista] e revela interesse por [pintura, encaixes ou jogos].',
          'Nas rotinas, [refeições, sono e higiene], com [grau de autonomia].',
          'Destacamos [principal conquista]. Continuaremos a apoiar [próximo passo], respeitando o seu ritmo. Agradecemos à família [mensagem].',
        ],
      },
    ],
    cuidados: [
      { nome: 'Usar a voz da criança', texto: 'uma frase dita por ela torna o relatório único.' },
      {
        nome: 'Descrever antes de interpretar',
        texto: 'contar o que aconteceu, e em que contexto.',
      },
      {
        nome: 'Respeitar os ritmos',
        texto: 'a fala e o desfralde variam muito. Não apresentar atrasos nem comparar crianças.',
      },
      {
        nome: 'Não sugerir diagnósticos',
        texto: 'as preocupações conversam-se primeiro com a família, em privado.',
      },
      {
        nome: 'Evitar estereótipos',
        texto: 'não associar brincadeiras ou comportamentos a ser menino ou menina.',
      },
      { nome: 'Proteger a privacidade', texto: 'não referir o nome de outras crianças.' },
    ],
    verificar: [
      'O nome, a idade e as datas estão certos?',
      'Cada área tem um exemplo real?',
      'Há uma frase ou um momento próprio da criança?',
      'Os desafios incluem o apoio dado pela equipa?',
      'Os próximos passos estão claros?',
      'O texto foi relido por outra pessoa?',
    ],
  },
  {
    sala: 'sala-3-anos',
    introducao:
      'Aos 3 anos, a criança entra na educação pré-escolar. Conversa, faz perguntas, cria histórias e começa a brincar mais em grupo. O relatório deve mostrar como participa, aprende e se relaciona. Em Portugal, as áreas deste guia seguem as Orientações Curriculares para a Educação Pré-Escolar (OCEPE), o documento que orienta o trabalho dos educadores dos 3 anos até à entrada no 1.º ciclo.',
    seccoes: [
      {
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Relatório de Apreciação: Sala dos 3 Anos' },
          { texto: 'Porquê? As Minhas Grandes Perguntas' },
          { texto: 'Aprender a Brincar' },
          { texto: 'Eu, os Outros e o Mundo' },
          { texto: 'O Meu Primeiro Ano no Jardim de Infância' },
        ],
      },
      {
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, idade, sala, período e educador(a). Vai no cabeçalho.',
          },
          {
            nome: 'Introdução',
            texto: 'integração, bem-estar e envolvimento nas atividades. Ocupa 1 parágrafo.',
          },
          {
            nome: 'Desenvolvimento',
            texto: 'aprendizagens por área, com exemplos. Ocupa 1 parágrafo por área.',
          },
          {
            nome: 'Conclusão',
            texto: 'progressos, próximos passos e mensagem à família. Ocupa 1 parágrafo.',
          },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          {
            nome: 'Pela integração',
            texto: '"O/A [Nome] integrou-se com facilidade no grupo e..."',
          },
          {
            nome: 'Criança nova',
            texto: '"Sendo o seu primeiro ano no jardim de infância, o/a [Nome]..."',
          },
          { nome: 'Pela curiosidade', texto: '"Com muitos \'porquês\', o/a [Nome] mostra..."' },
          { nome: 'Pela participação', texto: '"Nos momentos de grande grupo, o/a [Nome]..."' },
          {
            nome: 'Pela evolução',
            texto: '"Desde o início do ano letivo, o/a [Nome] revela progressos em..."',
          },
        ],
      },
      {
        titulo: 'Áreas a observar',
        areas: [
          {
            nome: 'Formação Pessoal e Social',
            observar:
              'autonomia, autoestima, regras, partilha, cooperação, resolução de conflitos, cuidados pessoais.',
            exemplos: [
              '"Conhece as rotinas da sala e cumpre pequenas tarefas, como distribuir os copos."',
              '"Começa a resolver conflitos através da palavra, com o apoio do adulto."',
              '"Come com autonomia e vai à casa de banho, pedindo ajuda quando precisa."',
            ],
          },
          {
            nome: 'Educação Física',
            observar: 'correr, saltar, trepar, lançar, equilíbrio, regras de jogos simples.',
            exemplos: [
              '"Corre, contorna obstáculos e salta com segurança."',
              '"Participa com entusiasmo em jogos e está a aprender a esperar pela sua vez."',
            ],
          },
          {
            nome: 'Educação Artística',
            observar: 'desenho, pintura, modelagem, faz de conta, música e dança.',
            exemplos: [
              '"Desenha as primeiras figuras humanas e conta o que representou."',
              '"No faz de conta, assume papéis, como médico/a ou cozinheiro/a."',
              '"Memoriza canções e acompanha o ritmo com palmas ou instrumentos."',
            ],
          },
          {
            nome: 'Linguagem Oral e Abordagem à Escrita',
            observar:
              'frases, vocabulário, perguntas, recontos, rimas, interesse por livros e pelo nome escrito.',
            exemplos: [
              '"Relata acontecimentos e participa nas conversas do grupo."',
              '"Reconta partes de uma história com a ajuda das imagens."',
              '"Começa a reconhecer o seu nome escrito."',
            ],
          },
          {
            nome: 'Matemática',
            observar: 'contagem, comparação, formas, tamanhos, padrões, noções de espaço.',
            exemplos: [
              '"Conta pequenas quantidades em situações do dia a dia."',
              '"Agrupa objetos por cor, forma ou tamanho."',
              '"Compreende noções como dentro, fora, em cima e em baixo."',
            ],
          },
          {
            nome: 'Conhecimento do Mundo',
            observar: 'curiosidade, perguntas, experiências, natureza, família, comunidade.',
            exemplos: [
              '"Faz perguntas sobre os animais e observa-os com atenção."',
              '"Nas experiências, diz o que pensa que vai acontecer."',
              '"Fala da sua família e interessa-se pelas vivências dos colegas."',
            ],
          },
          {
            nome: 'Interesses e forma de aprender',
            observar: 'áreas preferidas, concentração, iniciativa, persistência.',
            exemplos: [
              '"Escolhe com frequência a área das construções e explica o que criou."',
              '"Perante uma dificuldade, tenta de novo ou pede ajuda."',
            ],
          },
        ],
      },
      {
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'participativo/a, questionador/a, criativo/a, cooperante, confiante, empenhado/a, reservado/a, persistente.',
          },
          {
            nome: 'Verbos',
            texto: 'relata, reconta, coopera, compara, representa, questiona, sugere, envolve-se.',
          },
          {
            nome: 'Evolução',
            texto:
              'revela progressos em, demonstra maior confiança, com regularidade, com apoio pontual, está a desenvolver.',
          },
          {
            nome: 'Ligação entre ideias',
            texto: 'relativamente a, no que respeita a, de igual modo, neste âmbito.',
          },
        ],
      },
      {
        titulo: 'Como falar de momentos desafiantes',
        trocas: [
          {
            evitar: '"Não se concentra."',
            preferir:
              '"Envolve-se por mais tempo quando as propostas vão ao encontro dos seus interesses."',
          },
          {
            evitar: '"É tímido/a e não fala."',
            preferir: '"Prefere pequenos grupos, onde partilha as suas ideias com mais à-vontade."',
          },
          {
            evitar: '"Não cumpre regras."',
            preferir: '"Está a interiorizar as regras do grupo, com a orientação do adulto."',
          },
          {
            evitar: '"É mandão/mandona."',
            preferir:
              '"Gosta de liderar as brincadeiras e está a aprender a ouvir as ideias dos outros."',
          },
          {
            evitar: '"Não sabe desenhar."',
            preferir:
              '"Explora o desenho através de riscos e formas, aos quais começa a dar significado."',
          },
          {
            evitar: '"Só quer brincar."',
            preferir: '"É através da brincadeira que melhor se envolve e aprende."',
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          {
            nome: 'Progressos',
            texto: '"Destacamos a evolução na comunicação e na relação com o grupo."',
          },
          {
            nome: 'Próximos passos',
            texto: '"Continuaremos a criar oportunidades para que exprima ideias e tome decisões."',
          },
          {
            nome: 'Ligação a casa',
            texto: '"Sugerimos a leitura partilhada e as conversas sobre o dia."',
          },
          {
            nome: 'Família',
            texto: '"Agradecemos a presença e a colaboração ao longo deste percurso."',
          },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'O/A [Nome], de [idade], é uma criança [duas características]. Encontra-se [integração no grupo] e participa [forma de participação].',
          'Na Formação Pessoal e Social, [autonomia e relação com os outros].',
          'Na Expressão e Comunicação, [linguagem]. Revela interesse por [desenho, música ou faz de conta] e, a nível motor, [conquista]. Na Matemática, [exemplo].',
          'No Conhecimento do Mundo, mostra curiosidade por [tema] e [pergunta ou descoberta].',
          'Escolhe com frequência [área da sala], onde [exemplo]. Está a desenvolver [competência], com o apoio de [estratégia].',
          'Destacamos [principal progresso]. Continuaremos a promover [próximo passo]. Agradecemos à família [mensagem].',
        ],
      },
    ],
    cuidados: [
      {
        nome: 'Mostrar o processo',
        texto: 'contar como a criança chegou lá, e não apenas o resultado.',
      },
      { nome: 'Comparar só com ela própria', texto: 'valorizar a evolução desde o início do ano.' },
      {
        nome: 'Usar registos reais',
        texto: 'frases, desenhos e fotografias ajudam a recordar e a ilustrar.',
      },
      {
        nome: 'Não apressar a escrita',
        texto: 'reconhecer ou escrever o nome é uma descoberta, e não uma exigência aos 3 anos.',
      },
      {
        nome: 'Explicar os termos técnicos',
        texto: 'a família deve compreender tudo à primeira leitura.',
      },
      {
        nome: 'Não sugerir diagnósticos',
        texto: 'as preocupações conversam-se primeiro com a família, em privado.',
      },
      {
        nome: 'Proteger a privacidade',
        texto: 'não referir o nome nem mostrar a imagem de outras crianças.',
      },
    ],
    verificar: [
      'O nome, a idade e as datas estão certos?',
      'Todas as áreas têm um exemplo real?',
      'Há uma pergunta, uma frase ou uma criação da criança?',
      'Os desafios incluem as estratégias de apoio?',
      'Os próximos passos estão claros?',
      'O documento segue o modelo da instituição?',
      'O texto foi relido por outra pessoa?',
    ],
  },
];
