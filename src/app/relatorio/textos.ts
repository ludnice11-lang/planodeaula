// Um ponto da lista: o nome fica a negrito
interface Ponto {
  nome?: string;
  texto: string;
}

// Uma área a observar na criança
interface Area {
  nome: string;
  observar?: string;
  comecar?: string;
  pontos?: Ponto[];
  exemplos?: string[];
}

// Uma frase a evitar e outra melhor
interface Troca {
  evitar: string;
  preferir: string;
}

// Cada secção é um cartão branco. O "?" quer dizer que pode faltar
interface Seccao {
  // Título grande por cima do cartão, quando começa uma parte nova
  parte?: string;
  parteTexto?: string;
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
  {
    sala: 'pre-escolar',
    introducao:
      'O relatório conta à família como a criança aprende, participa e evolui. No pré-escolar, a avaliação é descritiva: não há notas nem comparações entre crianças. As áreas seguem as Orientações Curriculares para a Educação Pré-Escolar (OCEPE). Como usar: a Parte A serve para todas as idades. As Partes B, C e D trazem exemplos para cada uma. A Parte E ajuda a rever e a terminar o texto.',
    seccoes: [
      {
        parte: 'Parte A: base comum',
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, idade, sala, período e educador(a). Vai no cabeçalho.',
          },
          {
            nome: 'Introdução',
            texto: 'integração, bem-estar e forma de participar. Ocupa 1 parágrafo.',
          },
          {
            nome: 'Desenvolvimento',
            texto: 'aprendizagens por área, com exemplos. Ocupa 1 parágrafo por área.',
          },
          {
            nome: 'Voz da criança',
            texto: 'uma frase, opinião ou criação sua. Ocupa 1 a 3 linhas.',
          },
          {
            nome: 'Conclusão',
            texto: 'progressos, próximos passos e mensagem à família. Ocupa 1 parágrafo.',
          },
        ],
      },
      {
        titulo: 'O que observar em cada área',
        pontos: [
          {
            nome: 'Formação Pessoal e Social',
            texto: 'autonomia, autoestima, cooperação, regras, emoções, respeito pela diferença.',
          },
          {
            nome: 'Educação Física',
            texto: 'equilíbrio, coordenação, jogos, regras, confiança no corpo.',
          },
          {
            nome: 'Educação Artística',
            texto: 'desenho, pintura, modelagem, teatro, música, dança.',
          },
          {
            nome: 'Linguagem Oral e Abordagem à Escrita',
            texto:
              'vocabulário, diálogo, histórias, sons, rimas, interesse pela leitura e pela escrita.',
          },
          {
            nome: 'Matemática',
            texto: 'contagem, formas, padrões, medidas, resolução de problemas.',
          },
          {
            nome: 'Conhecimento do Mundo',
            texto: 'experiências, natureza, comunidade, tecnologia, curiosidade.',
          },
          {
            nome: 'Forma de aprender',
            texto: 'iniciativa, concentração, persistência, criatividade.',
          },
        ],
      },
      {
        titulo: 'Perguntas que ajudam a escrever',
        pontos: [
          { texto: 'O que escolhe fazer quando pode decidir?' },
          { texto: 'Com quem brinca, e de que forma?' },
          { texto: 'O que faz perante uma dificuldade?' },
          { texto: 'O que já consegue que não conseguia no início do ano?' },
          { texto: 'Que pergunta ou frase sua me ficou na memória?' },
        ],
      },
      {
        parte: 'Parte B: 4 anos',
        parteTexto:
          'Nesta idade, valorizar: a imaginação, as amizades, as conversas, a participação em grupo e a autonomia.',
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Imaginar, Criar e Descobrir' },
          { texto: 'As Minhas Histórias e Amizades' },
          { texto: 'Quatro Anos, Mil Ideias' },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          { texto: '"O/A [Nome] participa com entusiasmo na vida do grupo e..."' },
          { texto: '"Dotado/a de grande imaginação, o/a [Nome]..."' },
          { texto: '"Ao longo deste período, o/a [Nome] tem mostrado maior confiança em..."' },
        ],
      },
      {
        titulo: 'Exemplos por área',
        areas: [
          {
            nome: 'Formação Pessoal e Social',
            exemplos: [
              '"Estabelece amizades e procura soluções para pequenos conflitos."',
              '"Realiza com autonomia as rotinas de higiene e alimentação."',
            ],
          },
          {
            nome: 'Educação Física',
            exemplos: [
              '"Salta, equilibra-se e lança a bola com crescente coordenação."',
              '"Compreende e respeita regras de jogos simples."',
            ],
          },
          {
            nome: 'Educação Artística',
            exemplos: [
              '"Os seus desenhos apresentam mais pormenores e contam histórias."',
              '"No faz de conta, cria enredos e distribui papéis pelos colegas."',
            ],
          },
          {
            nome: 'Linguagem Oral e Abordagem à Escrita',
            exemplos: [
              '"Conta vivências com uma sequência cada vez mais clara."',
              '"Diverte-se com rimas e reconhece o seu nome e o de alguns colegas."',
            ],
          },
          {
            nome: 'Matemática',
            exemplos: [
              "\"Conta objetos e compara quantidades, usando 'mais' e 'menos'.\"",
              '"Continua padrões simples, como vermelho, azul, vermelho, azul."',
            ],
          },
          {
            nome: 'Conhecimento do Mundo',
            exemplos: [
              '"Faz perguntas, levanta hipóteses e observa os resultados das experiências."',
              '"Conhece algumas profissões e fala sobre a sua comunidade."',
            ],
          },
        ],
      },
      {
        titulo: 'Próximos passos possíveis',
        pontos: [
          { texto: 'Esperar pela sua vez e ouvir os outros.' },
          { texto: 'Alargar o vocabulário e recontar histórias.' },
          { texto: 'Experimentar novos materiais e jogos com regras.' },
        ],
      },
      {
        parte: 'Parte C: 5 anos',
        parteTexto:
          'Nesta idade, valorizar: a responsabilidade, o trabalho em projeto, a explicação das ideias e a curiosidade pelas letras e pelos números.',
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Pensar, Participar e Crescer' },
          { texto: 'Os Meus Projetos e Descobertas' },
          { texto: 'Já Tenho Muito para Contar' },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          { texto: '"O/A [Nome] revela-se uma criança responsável e participativa, que..."' },
          { texto: '"Nos projetos do grupo, o/a [Nome] contribui com..."' },
          { texto: '"Este ano, o/a [Nome] consolidou a sua autonomia e..."' },
        ],
      },
      {
        titulo: 'Exemplos por área',
        areas: [
          {
            nome: 'Formação Pessoal e Social',
            exemplos: [
              '"Assume tarefas na sala e cumpre-as com responsabilidade."',
              '"Expressa a sua opinião e começa a considerar a dos colegas."',
            ],
          },
          {
            nome: 'Educação Física',
            exemplos: [
              '"Participa em percursos e jogos que exigem coordenação e estratégia."',
              '"Coopera com a equipa e lida cada vez melhor com a derrota."',
            ],
          },
          {
            nome: 'Educação Artística',
            exemplos: [
              '"Planeia as suas criações e escolhe os materiais."',
              '"Participa em dramatizações, usando a voz e o corpo com expressividade."',
            ],
          },
          {
            nome: 'Linguagem Oral e Abordagem à Escrita',
            exemplos: [
              '"Explica as suas ideias e faz perguntas para saber mais."',
              '"Identifica sons iniciais e rimas e divide palavras em sílabas."',
              '"Escreve o seu nome e mostra interesse em copiar ou tentar escrever palavras."',
            ],
          },
          {
            nome: 'Matemática',
            exemplos: [
              '"Resolve pequenos problemas de juntar e retirar, com apoio de objetos."',
              '"Identifica formas geométricas e cria os seus próprios padrões."',
            ],
          },
          {
            nome: 'Conhecimento do Mundo',
            exemplos: [
              '"Participa em pesquisas e regista descobertas por meio de desenhos."',
              '"Revela preocupação com a natureza e separa os resíduos."',
            ],
          },
        ],
      },
      {
        titulo: 'Próximos passos possíveis',
        pontos: [
          { texto: 'Concluir tarefas com maior autonomia.' },
          { texto: 'Argumentar e tomar decisões em grupo.' },
          { texto: 'Continuar a explorar os sons, as letras e os números a brincar.' },
        ],
      },
      {
        parte: 'Parte D: 6 anos e transição para o 1.º ciclo',
        parteTexto:
          'Nesta idade, valorizar: a autoconfiança, a organização, a iniciativa e a motivação para a nova etapa.',
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Pronto/a para Novas Aventuras' },
          { texto: 'O Meu Caminho até à Escola' },
          { texto: 'Levo na Mochila Tudo o que Aprendi' },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          { texto: '"A terminar o seu percurso no pré-escolar, o/a [Nome]..."' },
          { texto: '"O/A [Nome] mostra-se confiante e curioso/a perante a entrada no 1.º ciclo."' },
          { texto: '"Ao olhar para o caminho percorrido, destacamos..."' },
        ],
      },
      {
        titulo: 'Exemplos por área',
        areas: [
          {
            nome: 'Formação Pessoal e Social',
            exemplos: [
              '"Organiza os seus materiais e toma iniciativa nas tarefas."',
              '"Ajuda os colegas e participa na procura de soluções justas."',
            ],
          },
          {
            nome: 'Educação Física',
            exemplos: [
              '"Combina movimentos com coordenação e controla melhor a força e a velocidade."',
              '"Conhece as regras dos jogos e ajuda a explicá-las."',
            ],
          },
          {
            nome: 'Educação Artística',
            exemplos: [
              '"Representa ideias com pormenor e explica as suas escolhas."',
              '"Cria histórias, personagens e movimentos em colaboração com os colegas."',
            ],
          },
          {
            nome: 'Linguagem Oral e Abordagem à Escrita',
            exemplos: [
              '"Conta histórias com princípio, meio e fim."',
              '"Reconhece algumas letras e relaciona-as com os sons."',
              '"Compreende que a escrita serve para comunicar e usa-a nas brincadeiras."',
            ],
          },
          {
            nome: 'Matemática',
            exemplos: [
              '"Conta, compara e ordena quantidades com segurança."',
              '"Explica como pensou para resolver um problema."',
            ],
          },
          {
            nome: 'Conhecimento do Mundo',
            exemplos: [
              '"Planeia experiências simples e compara o que previu com o que aconteceu."',
              '"Usa noções de tempo, como ontem, hoje e amanhã."',
            ],
          },
        ],
      },
      {
        titulo: 'Falar da transição',
        pontos: [
          {
            texto: '"Demonstra interesse pela escola e fala com entusiasmo do que quer aprender."',
          },
          {
            texto:
              '"Manifesta alguma ansiedade perante a mudança, que temos acolhido através de conversas e histórias."',
          },
          {
            texto:
              '"Leva consigo a curiosidade e a vontade de aprender, que serão importantes na nova etapa."',
          },
        ],
        nota: 'Atenção: ler e escrever não é requisito para entrar no 1.º ciclo. Se houver dúvidas sobre a entrada na escola, devem ser conversadas com a família e tratadas pelos procedimentos próprios, e não decididas no relatório.',
      },
      {
        parte: 'Parte E: terminar e rever',
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'participativo/a, autónomo/a, criativo/a, responsável, cooperante, reflexivo/a, perseverante, comunicativo/a, sensível.',
          },
          {
            nome: 'Verbos',
            texto:
              'argumenta, planeia, coopera, investiga, explica, organiza, representa, propõe, resolve.',
          },
          {
            nome: 'Evolução',
            texto:
              'consolidou, demonstra crescente autonomia, com regularidade, com apoio pontual, está a desenvolver.',
          },
          {
            nome: 'Ligação entre ideias',
            texto: 'no que respeita a, relativamente a, neste âmbito, de igual modo, por sua vez.',
          },
        ],
      },
      {
        titulo: 'Como falar de momentos desafiantes',
        trocas: [
          {
            evitar: '"É distraído/a."',
            preferir: '"Mantém-se mais envolvido/a em propostas curtas ou práticas."',
          },
          {
            evitar: '"É conversador/a de mais."',
            preferir: '"Gosta muito de comunicar e está a aprender a gerir os momentos de escuta."',
          },
          {
            evitar: '"Tem mau perder."',
            preferir: '"Está a aprender a lidar com a derrota, com o apoio do grupo."',
          },
          {
            evitar: '"É preguiçoso/a."',
            preferir: '"Precisa de incentivo para iniciar ou concluir algumas tarefas."',
          },
          {
            evitar: '"Não sabe as letras."',
            preferir: '"Começa a interessar-se pelas letras, sobretudo as do seu nome."',
          },
          {
            evitar: '"Não está preparado/a para a escola."',
            preferir: '"Continuaremos a apoiar [aspeto concreto], em parceria com a família."',
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          {
            nome: 'Progressos',
            texto: '"Destacamos a evolução em [área], visível quando [exemplo]."',
          },
          {
            nome: 'Próximos passos',
            texto: '"Continuaremos a promover situações que reforcem..."',
          },
          {
            nome: 'Ligação a casa',
            texto:
              '"Sugerimos jogos de tabuleiro, leitura partilhada e pequenas tarefas do dia a dia."',
          },
          {
            nome: 'Despedida',
            texto:
              '"Foi um privilégio acompanhar este percurso. Desejamos-lhe muitas descobertas felizes."',
          },
          { nome: 'Família', texto: '"Agradecemos a confiança e a colaboração."' },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'O/A [Nome], de [idade], é uma criança [duas características]. Está [integração no grupo] e participa [forma de participação].',
          'Na Formação Pessoal e Social, [autonomia, relações e regras].',
          'No domínio da linguagem, [comunicação, histórias e escrita]. Na Matemática, [exemplo]. Na Educação Artística, revela preferência por [expressão], e na Educação Física, [conquista].',
          'No Conhecimento do Mundo, interessou-se por [tema ou projeto], onde [contributo].',
          'Nas suas palavras: "[frase da criança]".',
          'Perante os desafios, [reação], e temos apoiado através de [estratégia].',
          'Destacamos [principal progresso]. Continuaremos a promover [próximo passo]. Agradecemos à família [mensagem].',
        ],
        nota: 'Para os finalistas, acrescentar: "Ao iniciar o 1.º ciclo, leva consigo [qualidade ou aprendizagem]. Desejamos-lhe [mensagem]."',
      },
    ],
    cuidados: [
      {
        nome: 'Mostrar com exemplos',
        texto: '"Propôs votar no nome do peixe" diz mais do que "É participativo".',
      },
      {
        nome: 'Comparar só com ela própria',
        texto: 'referir a evolução desde o período anterior.',
      },
      {
        nome: 'Equilibrar',
        texto: 'incluir conquistas e aspetos a apoiar, com as estratégias usadas.',
      },
      {
        nome: 'Escrever para a família',
        texto: 'explicar os termos técnicos ou trocá-los por palavras simples.',
      },
      {
        nome: 'Não sugerir diagnósticos',
        texto: 'as preocupações conversam-se primeiro com a família, em privado.',
      },
      {
        nome: 'Evitar estereótipos',
        texto: 'não usar ideias feitas sobre o género, a cultura ou a família.',
      },
      {
        nome: 'Proteger a privacidade',
        texto: 'não referir o nome nem mostrar a imagem de outras crianças.',
      },
    ],
    verificar: [
      'O nome, a idade e as datas estão certos?',
      'Todas as áreas têm um exemplo real?',
      'A voz da criança está presente?',
      'Os desafios incluem as estratégias de apoio?',
      'Os próximos passos estão claros?',
      'O texto é único, e não uma cópia de outro relatório?',
      'O documento segue o modelo da instituição?',
      'O texto foi relido por outra pessoa?',
    ],
  },
  {
    sala: '1-ano',
    introducao:
      'No 1.º ano, a criança aprende a ler, a escrever e a calcular, e adapta-se às rotinas da escola. O relatório deve mostrar o que já aprendeu, como aprende e de que apoio precisa. Servem de base as Aprendizagens Essenciais, documento oficial que indica o que se espera em cada ano. Cada escola tem também os seus critérios e o seu modelo, que devem ser confirmados.',
    seccoes: [
      {
        titulo: 'Ideias de título',
        pontos: [
          { texto: 'Relatório de Apreciação: 1.º Ano' },
          { texto: 'Apreciação Descritiva das Aprendizagens' },
          { texto: 'As Minhas Primeiras Letras e Números' },
          { texto: 'Já Sei Ler o Mundo' },
          { texto: 'Um Ano de Grandes Conquistas' },
        ],
      },
      {
        titulo: 'Estrutura',
        pontos: [
          {
            nome: 'Identificação',
            texto: 'nome, turma, período ou semestre e professor(a). Vai no cabeçalho.',
          },
          {
            nome: 'Introdução',
            texto: 'adaptação à escola, atitude e participação. Ocupa 1 parágrafo.',
          },
          {
            nome: 'Desenvolvimento',
            texto: 'aprendizagens por disciplina, com exemplos. Ocupa 2 a 4 frases por disciplina.',
          },
          { nome: 'Atitudes', texto: 'autonomia, empenho, relações e regras. Ocupa 1 parágrafo.' },
          {
            nome: 'Conclusão',
            texto:
              'progressos, aspetos a melhorar, estratégias e mensagem à família. Ocupa 1 parágrafo.',
          },
        ],
      },
      {
        titulo: 'Como iniciar',
        pontos: [
          { nome: 'Pela adaptação', texto: '"O/A [Nome] adaptou-se bem à rotina do 1.º ano e..."' },
          {
            nome: 'Adaptação gradual',
            texto: '"A adaptação ao 1.º ciclo tem sido gradual, e o/a [Nome] mostra-se..."',
          },
          { nome: 'Pela atitude', texto: '"O/A [Nome] é um/a aluno/a interessado/a, que..."' },
          { nome: 'Pela participação', texto: '"Nas aulas, o/a [Nome] participa..."' },
          { nome: 'Pela evolução', texto: '"Ao longo deste período, o/a [Nome] progrediu em..."' },
        ],
      },
      {
        titulo: 'Áreas a apreciar',
        areas: [
          {
            nome: 'Português',
            observar:
              'oralidade, sons, letras, leitura, compreensão, caligrafia, escrita de palavras e frases.',
            pontos: [
              {
                nome: 'Com segurança',
                texto: '"Lê pequenos textos com fluência crescente e compreende o que lê."',
              },
              {
                nome: 'Em desenvolvimento',
                texto: '"Lê palavras e frases simples e está a ganhar fluência."',
              },
              {
                nome: 'Com apoio',
                texto:
                  '"Reconhece as letras trabalhadas e precisa de apoio para as juntar em sílabas e palavras."',
              },
              {
                nome: 'Escrita',
                texto: '"Escreve frases simples e começa a usar a maiúscula e o ponto final."',
              },
            ],
          },
          {
            nome: 'Matemática',
            observar: 'contagem, números, adição e subtração, problemas, formas, medidas, dados.',
            pontos: [
              { nome: 'Com segurança', texto: '"Calcula mentalmente e explica como pensou."' },
              {
                nome: 'Em desenvolvimento',
                texto: '"Resolve adições e subtrações com apoio de materiais ou desenhos."',
              },
              {
                nome: 'Com apoio',
                texto:
                  '"Está a consolidar a relação entre o número e a quantidade, com o uso de objetos."',
              },
            ],
          },
          {
            nome: 'Estudo do Meio',
            observar: 'curiosidade, corpo, família, escola, natureza, tempo, experiências.',
            exemplos: [
              '"Faz perguntas pertinentes e partilha o que sabe."',
              '"Observa, compara e regista descobertas por meio de desenhos e palavras."',
            ],
          },
          {
            nome: 'Educação Artística',
            observar: 'artes visuais, expressão dramática, música e dança.',
            exemplos: [
              '"Explora os materiais com criatividade e aprecia os trabalhos dos colegas."',
              '"Participa com entusiasmo em canções e dramatizações."',
            ],
          },
          {
            nome: 'Educação Física',
            observar: 'coordenação, equilíbrio, jogos, regras, cooperação.',
            exemplos: [
              '"Realiza percursos com coordenação e respeita as regras dos jogos."',
              '"Está a ganhar confiança nos saltos e nos exercícios de equilíbrio."',
            ],
          },
          {
            nome: 'Cidadania e atitudes',
            observar:
              'respeito, entreajuda, responsabilidade, organização, atenção, gestão das emoções.',
            exemplos: [
              '"Relaciona-se bem com os colegas e oferece ajuda."',
              '"Cuida dos materiais e começa a organizar-se com autonomia."',
              '"Está a aprender a levantar a mão e a esperar pela sua vez."',
            ],
          },
        ],
        nota: 'Outras componentes: incluir apenas as que o aluno frequenta, como Apoio ao Estudo, Inglês, EMRC ou outras atividades.',
      },
      {
        titulo: 'Adaptar ao momento do ano',
        pontos: [
          {
            nome: 'Início',
            texto: 'adaptação, rotinas, linguagem oral, primeiras letras e números.',
          },
          { nome: 'Meio', texto: 'evolução na leitura, na escrita, no cálculo e na autonomia.' },
          {
            nome: 'Final',
            texto:
              'balanço das aprendizagens, comparação com o ponto de partida e preparação para o 2.º ano.',
          },
        ],
      },
      {
        titulo: 'Banco de palavras',
        pontos: [
          {
            nome: 'Características',
            texto:
              'empenhado/a, interessado/a, participativo/a, responsável, organizado/a, curioso/a, persistente, cooperante.',
          },
          {
            nome: 'Verbos',
            texto:
              'identifica, lê, compreende, escreve, calcula, resolve, explica, aplica, coopera.',
          },
          {
            nome: 'Grau de autonomia',
            texto: 'com autonomia, com segurança, com apoio pontual, com apoio frequente.',
          },
          {
            nome: 'Evolução',
            texto:
              'progrediu, consolidou, está a desenvolver, revela melhorias, necessita de reforçar.',
          },
        ],
      },
      {
        titulo: 'Como falar de dificuldades',
        trocas: [
          {
            evitar: '"Não sabe ler."',
            preferir:
              '"Identifica várias letras e está a desenvolver a leitura de palavras, com apoio."',
          },
          {
            evitar: '"Tem má letra."',
            preferir: '"Está a melhorar o traçado das letras e o respeito pelas linhas."',
          },
          {
            evitar: '"É fraco/a a Matemática."',
            preferir: '"Necessita de reforçar o cálculo, com recurso a materiais concretos."',
          },
          {
            evitar: '"Está sempre distraído/a."',
            preferir: '"Beneficia de tarefas curtas e de orientação para manter a atenção."',
          },
          {
            evitar: '"É lento/a."',
            preferir: '"Precisa de mais tempo para concluir as tarefas, que realiza com cuidado."',
          },
          {
            evitar: '"Porta-se mal."',
            preferir:
              '"Está a interiorizar as regras da sala e responde bem a orientações claras."',
          },
        ],
        nota: 'Fórmula útil: o que já faz + o que precisa de desenvolver + como vamos ajudar. Por exemplo: "Lê palavras simples com segurança. Precisa de desenvolver a leitura de frases. Para isso, faremos leituras curtas diárias, a pares e com o professor."',
      },
      {
        titulo: 'Estratégias que se podem sugerir',
        areas: [
          {
            nome: 'Na escola',
            exemplos: [
              'Leitura a pares ou em pequeno grupo.',
              'Uso de materiais concretos na Matemática.',
              'Tarefas divididas em passos.',
              'Mais tempo e reforço positivo.',
            ],
          },
          {
            nome: 'Em casa',
            exemplos: [
              'Ler em conjunto 10 minutos por dia.',
              'Escrever listas, bilhetes e legendas.',
              'Contar objetos e jogar com dados ou cartas.',
              'Preparar a mochila com a criança.',
            ],
          },
        ],
      },
      {
        titulo: 'Como concluir',
        pontos: [
          {
            nome: 'Bom progresso',
            texto:
              '"O/A [Nome] fez um percurso muito positivo. Deve continuar a ler e a escrever com regularidade."',
          },
          {
            nome: 'Progresso gradual',
            texto: '"Tem evoluído ao seu ritmo e beneficiará da continuação do apoio na leitura."',
          },
          {
            nome: 'Necessidade de apoio',
            texto:
              '"Continuaremos a trabalhar em parceria com a família para reforçar [aprendizagem]."',
          },
          {
            nome: 'Final do ano',
            texto:
              '"Termina o 1.º ano com conquistas importantes e motivação para continuar a aprender."',
          },
        ],
      },
      {
        titulo: 'Modelo para preencher',
        modelo: [
          'O/A [Nome] [adaptação ao 1.º ano]. É um/a aluno/a [duas características], que participa [forma de participação].',
          'Em Português, [leitura], [compreensão] e [escrita]. Em Matemática, [números e cálculo] e resolve problemas [grau de autonomia].',
          'Em Estudo do Meio, mostra interesse por [tema]. Na Educação Artística, [exemplo], e na Educação Física, [exemplo].',
          'Na relação com os outros, [atitude]. Quanto à autonomia, [organização e realização das tarefas].',
          'Destacamos [principal progresso]. Deve continuar a desenvolver [aspeto], através de [estratégia]. Agradecemos à família [mensagem].',
        ],
      },
    ],
    cuidados: [
      {
        nome: 'Coerência',
        texto: 'o texto deve corresponder à avaliação atribuída e aos registos do professor.',
      },
      {
        nome: 'Exemplos concretos',
        texto: 'dizer o que o aluno faz, em vez de usar só "bom" ou "fraco".',
      },
      { nome: 'Comparar só com ele próprio', texto: 'não referir a posição na turma.' },
      { nome: 'Linguagem clara', texto: 'a família deve compreender sem precisar de explicações.' },
      {
        nome: 'Sem diagnósticos',
        texto:
          'não sugerir dislexia, hiperatividade ou outras condições. As preocupações seguem os procedimentos da escola e conversam-se com a família.',
      },
      {
        nome: 'Privacidade',
        texto: 'não incluir dados de saúde, situações familiares nem nomes de outros alunos.',
      },
    ],
    verificar: [
      'O nome, a turma e o período estão certos?',
      'Todas as disciplinas têm uma apreciação?',
      'Há pelo menos um progresso concreto?',
      'As dificuldades incluem estratégias de apoio?',
      'O texto está de acordo com a avaliação e os critérios da escola?',
      'O documento segue o modelo do agrupamento?',
      'O texto foi relido por outra pessoa?',
    ],
  },
];
