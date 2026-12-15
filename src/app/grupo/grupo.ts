import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-grupo',
  templateUrl: './grupo.html',
})
export class Grupo {
  // Ano que vem do endereço (vazio em /jogos/grupo)
  ano = input<string>();

  // Todos os jogos de grupo
  jogos: Jogo[] = [
    // 1.º ano
    {
      nome: 'Tração à corda',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Uma corda grossa, um lenço e giz',
      objetivo:
        'Desenvolver a força e a cooperação, mostrando à criança que o esforço conjunto ajuda a equipa a alcançar um objetivo.',
      desenvolve: [
        'Força e equilíbrio',
        'Coordenação em grupo',
        'Atenção aos sinais',
        'União e persistência',
      ],
      passos: [
        'O professor ata o lenço no meio da corda e marca uma linha no chão, por baixo dele.',
        'Faz outra marca a 1 metro de cada lado.',
        'Cada equipa segura um lado da corda.',
        'Ao sinal, todos puxam. Ganha a ronda quem trouxer o lenço até à sua marca.',
        'Vence quem ganhar 2 de 3 rondas.',
      ],
      professor:
        'Equilibra as equipas e dá os sinais de começar e parar. Ninguém enrola a corda na mão ou no corpo, nem a larga de repente.',
    },
    {
      nome: 'Corrida da bola',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: '2 bolas',
      objetivo:
        'Desenvolver a coordenação motora e a agilidade, incentivando a criança a respeitar a sequência e a colaborar com o ritmo da equipa.',
      desenvolve: [
        'Coordenação entre olhos e mãos',
        'Agilidade',
        'Noção de ordem e direção (frente, trás, cima, baixo)',
        'Concentração e espera pela vez',
      ],
      passos: [
        'Cada equipa forma uma fila, com as crianças umas atrás das outras.',
        'A primeira passa a bola por cima da cabeça para a de trás, e assim até ao fim.',
        'A última corre com a bola até à frente da fila e recomeça.',
        'Se a bola cair, a criança apanha-a e continua do mesmo lugar.',
        'Vence a equipa em que a primeira criança voltar mais cedo à frente da fila.',
      ],
      professor:
        'Confirma se as equipas têm o mesmo número de crianças. Se sobrar uma, alguém da equipa mais pequena joga duas vezes.',
      tituloExemplos: 'Variações',
      exemplos: ['passar a bola por baixo das pernas', 'passar a bola pelo lado'],
    },
    {
      nome: 'Equipa desafia equipa',
      ano: '1',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Uma bola, uma corda e giz',
      objetivo:
        'Estimular a criatividade e a tomada de decisões em grupo, levando a criança a propor, planear e superar desafios com os colegas.',
      desenvolve: [
        'Criatividade e resolução de problemas',
        'Comunicação e liderança',
        'Equilíbrio e coordenação',
        'Respeito pelas ideias dos outros',
      ],
      passos: [
        'A equipa A inventa um desafio e fá-lo primeiro, para provar que é possível.',
        'A equipa B tenta repetir. Se conseguir, ganha 1 ponto.',
        'Depois, a equipa B cria o desafio para a equipa A.',
        'Após 4 desafios para cada lado, vence quem tiver mais pontos. Se houver empate, o professor cria um desafio final.',
      ],
      professor:
        'Aprova cada desafio antes, para que seja seguro e possível para todos, e marca os pontos.',
      tituloExemplos: 'Ideias de desafios',
      exemplos: [
        'ficar num pé só até contar 10',
        'passar a bola entre todos sem a deixar cair',
        'formar uma letra com o corpo de todos',
        'saltar por cima da corda no chão com os pés juntos',
        'fazer uma fila do mais baixo para o mais alto',
      ],
    },

    // 2.º ano
    {
      nome: 'Jogo do mata',
      ano: '2',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Uma bola macia e giz',
      objetivo:
        'Desenvolver a agilidade e a pontaria, incentivando a criança a criar estratégias com a equipa e a respeitar as regras.',
      desenvolve: [
        'Lançar, agarrar e desviar',
        'Agilidade e reflexos',
        'Estratégia em equipa',
        'Autocontrolo',
      ],
      passos: [
        'O professor marca um retângulo no chão, dividido ao meio. Cada equipa fica de um lado.',
        'Uma criança lança a bola e tenta tocar em alguém da outra equipa.',
        'Quem for tocado vai para o "cemitério", a área atrás do campo adversário.',
        'De lá, também pode lançar a bola. Se acertar em alguém, volta ao jogo.',
        'Se a criança agarrar a bola no ar, não vai para o "cemitério".',
        'Após 10 minutos, vence a equipa com mais jogadores em campo.',
      ],
      professor:
        'Usa só uma bola macia, lembra que só vale da cintura para baixo e garante que todos lançam.',
    },
    {
      nome: 'Lenço dos números',
      ano: '2',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Um lenço e giz',
      objetivo: 'Exercitar o cálculo mental e a rapidez de reação, unindo matemática e movimento.',
      desenvolve: [
        'Adição e subtração',
        'Atenção e escuta',
        'Velocidade e agilidade',
        'Tomada de decisão',
      ],
      passos: [
        'As equipas ficam em duas linhas, frente a frente, a uns 8 metros. O lenço fica no meio.',
        'Cada criança recebe um número, e os números repetem-se nas duas equipas.',
        'O professor diz uma conta: "3 + 4!"',
        'As duas crianças com o número 7 correm para apanhar o lenço.',
        'Quem o apanhar e voltar à sua linha sem ser tocado ganha 1 ponto. Se for tocado, o ponto é da outra equipa.',
        'Vence quem fizer 10 pontos primeiro.',
      ],
      professor: 'Prepara contas com resultados que existam nas equipas e chama todos os números.',
    },
    {
      nome: 'Corrida das palavras',
      ano: '2',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Dois conjuntos iguais de letras em papel e giz',
      objetivo:
        'Reforçar a escrita e a leitura de palavras, estimulando a colaboração entre os colegas.',
      desenvolve: [
        'Ortografia e ordem das letras',
        'Leitura',
        'Agilidade',
        'Organização em equipa',
      ],
      passos: [
        'O professor espalha um conjunto de letras à frente de cada equipa, a uns 5 metros.',
        'O professor diz uma palavra: "PATO!"',
        'Uma criança de cada vez corre, apanha uma letra e volta. Só então vai a seguinte.',
        'A equipa monta a palavra no chão e lê-a em voz alta.',
        'A primeira a montar corretamente ganha 2 pontos. A outra também ganha 1 ponto se acertar.',
      ],
      professor:
        'Confirma se há letras repetidas suficientes, como os três A de "banana", e prende os papéis se houver vento.',
      tituloExemplos: 'Palavras',
      exemplos: ['pato', 'bola', 'livro', 'escola', 'amigo', 'jardim', 'sapato', 'banana'],
    },

    // 3.º ano
    {
      nome: 'Rouba a bandeira',
      ano: '3',
      organizacao: 'Duas equipas, ao ar livre',
      material: 'Duas bandeiras ou lenços e giz',
      objetivo:
        'Desenvolver o planeamento em grupo e a agilidade, com funções diferentes para cada criança.',
      desenvolve: ['Estratégia e comunicação', 'Velocidade e agilidade', 'Solidariedade'],
      passos: [
        'O professor divide o espaço ao meio. Cada equipa coloca a bandeira no fundo do seu campo.',
        'O objetivo é apanhar a bandeira adversária e trazê-la para o próprio campo.',
        'Quem for tocado no campo adversário fica "congelado".',
        'Um colega de equipa pode descongelá-lo com um toque.',
        'Cada bandeira conquistada vale 1 ponto.',
      ],
      professor: 'Dá 2 minutos para cada equipa combinar a estratégia e lembra que o toque é leve.',
    },
    {
      nome: 'Bowling da multiplicação',
      ano: '3',
      organizacao: 'Equipas de 4 ou 5',
      material: '6 garrafas de plástico e uma bola por equipa',
      objetivo:
        'Aplicar a multiplicação e a adição numa situação concreta, desenvolvendo também a pontaria.',
      desenvolve: ['Multiplicação e soma', 'Pontaria e controlo da força', 'Registo de resultados'],
      passos: [
        'Cada equipa arruma as suas garrafas em forma de triângulo.',
        'O professor anuncia quanto vale cada garrafa: "Nesta ronda, vale 3!"',
        'Uma criança de cada equipa lança a bola.',
        'A equipa multiplica as garrafas derrubadas: 4 garrafas × 3 = 12 pontos.',
        'Após 5 rondas, a equipa soma tudo. Vence o maior total.',
      ],
      professor: 'Muda o valor a cada ronda e confirma as contas.',
    },
    {
      nome: 'Estafeta da frase',
      ano: '3',
      organizacao: 'Duas equipas',
      material: 'Cartões com palavras',
      objetivo:
        'Reforçar a leitura e a construção de frases, com atenção à ordem das palavras e à pontuação.',
      desenvolve: [
        'Leitura e estrutura da frase',
        'Uso da maiúscula e do ponto final',
        'Agilidade e organização em equipa',
      ],
      passos: [
        'O professor coloca à frente de cada equipa os cartões de uma frase, baralhados.',
        'Uma criança de cada vez corre, apanha um cartão e volta.',
        'Com todos os cartões, a equipa monta a frase e lê-a em voz alta.',
        'A primeira a acertar ganha 2 pontos. A outra ganha 1 se também acertar.',
      ],
      professor:
        'Prepara um conjunto igual para cada equipa e pergunta: "Como descobriram a primeira palavra?"',
      tituloExemplos: 'Frases',
      exemplos: ['O menino leu um livro na biblioteca.', 'As crianças plantaram flores no jardim.'],
    },

    // 4.º ano
    {
      nome: 'Bola ao capitão',
      ano: '4',
      organizacao: 'Duas equipas',
      material: 'Uma bola macia, coletes e giz',
      objetivo:
        'Desenvolver o passe e a cooperação, mostrando a importância de cada jogador na equipa.',
      desenvolve: ['Passar e receber', 'Ocupação do espaço', 'Estratégia e comunicação'],
      passos: [
        'Cada equipa tem um capitão, dentro de uma área no fundo do campo adversário.',
        'As equipas passam a bola com as mãos até chegar ao seu capitão.',
        'Quem tem a bola não pode correr e tem 5 segundos para a passar.',
        'Cada bola que o capitão agarra vale 1 ponto.',
        'O capitão muda a cada ponto.',
      ],
      professor: 'Não permite contacto físico e pode exigir 3 passes antes de marcar.',
    },
    {
      nome: 'Corrida do verdadeiro ou falso',
      ano: '4',
      organizacao: 'Duas equipas',
      material: 'Giz e uma lista de frases',
      objetivo:
        'Rever conteúdos de várias disciplinas, estimulando a decisão rápida e a justificação das respostas.',
      desenvolve: ['Compreensão oral', 'Argumentação', 'Agilidade'],
      passos: [
        'O professor marca no chão uma área "Verdadeiro" e outra "Falso".',
        'Cada equipa forma uma fila, e o professor lê uma frase.',
        'O primeiro de cada fila corre para a área que acha certa.',
        'Quem acertar ganha 1 ponto. Quem explicar o motivo ganha mais 1.',
      ],
      professor: 'Marca áreas largas, para evitar choques, e deixa a equipa ajudar na explicação.',
      tituloExemplos: 'Frases',
      exemplos: [
        'Metade de 50 é 25. (verdadeiro)',
        'A baleia é um peixe. (falso: é um mamífero)',
        '7 × 8 é igual a 54. (falso: é 56)',
        'A Terra gira em torno do Sol. (verdadeiro)',
      ],
    },
    {
      nome: 'Puzzle das frações',
      ano: '4',
      organizacao: 'Equipas de 4 ou 5',
      material: 'Círculos de papel cortados em metades, quartos e oitavos',
      objetivo: 'Compreender as frações como partes de um inteiro, de forma concreta.',
      desenvolve: [
        'Noção e comparação de frações',
        'Resolução de problemas',
        'Organização em equipa',
      ],
      passos: [
        'O professor espalha as peças a uns 5 metros das equipas.',
        'Uma criança de cada vez corre, apanha uma peça e volta.',
        'A equipa junta as peças para formar círculos inteiros.',
        'As peças que não servem podem ser devolvidas na vez do seguinte.',
        'Após 5 minutos, cada círculo completo vale 1 ponto. Se usar peças de tamanhos diferentes, vale 2.',
      ],
      professor: 'Escreve a fração em cada peça e pede que a equipa explique o que formou.',
      tituloExemplos: 'Exemplo',
      exemplos: ['1/2 + 1/4 + 1/4 = 1 inteiro'],
    },

    // 5.º ano
    {
      nome: 'Jogo do galo gigante',
      ano: '5',
      organizacao: 'Duas equipas',
      material: 'Giz e 4 coletes ou objetos por equipa, de uma cor diferente para cada uma',
      objetivo:
        'Unir velocidade e estratégia, levando a criança a decidir rápido a favor da equipa.',
      desenvolve: ['Raciocínio sob pressão', 'Agilidade', 'Observação e cooperação'],
      passos: [
        'O professor desenha um jogo do galo no chão, a uns 8 metros das equipas.',
        'Uma criança de cada equipa corre e coloca um objeto numa casa.',
        'Volta e toca na mão da seguinte, que já pode sair.',
        'Quando os 4 objetos da equipa estiverem no chão, os seguintes mudam um deles de lugar.',
        'A primeira equipa a fazer uma linha de 3 ganha 1 ponto.',
      ],
      professor: 'Controla as saídas e não deixa mexer nos objetos adversários.',
    },
    {
      nome: 'Voleibol de lençol',
      ano: '5',
      organizacao: 'Duas equipas',
      material: 'Lençóis ou toalhas, uma bola leve e uma corda ou rede',
      objetivo:
        'Desenvolver a coordenação coletiva, mostrando que o resultado depende da sintonia do grupo.',
      desenvolve: ['Movimento sincronizado', 'Comunicação', 'Noção de força e direção'],
      passos: [
        'O professor estica a corda entre os dois campos.',
        'Cada equipa, em grupos de 4, segura um lençol pelas pontas.',
        'O grupo lança a bola com o lençol por cima da corda.',
        'A outra equipa tem de a agarrar com o seu lençol.',
        'Se a bola cair no chão, é 1 ponto para quem lançou. Se sair do campo, o ponto é da outra equipa.',
      ],
      professor:
        'Muda os grupos a cada 5 pontos e incentiva a combinar sinais, como "1, 2, 3, já!".',
    },
    {
      nome: 'Campo minado',
      ano: '5',
      organizacao: 'Duas equipas',
      material: 'Giz e, para o professor, um papel com os caminhos secretos',
      objetivo: 'Desenvolver a memória e a cooperação, usando o erro como informação para avançar.',
      desenvolve: ['Memória visual', 'Atenção e comunicação', 'Aprendizagem com os erros'],
      passos: [
        'O professor desenha duas grelhas iguais de 4 × 5 quadrados, uma por equipa.',
        'Tem, em papel, um caminho secreto para cada grelha.',
        'Uma criança de cada vez avança, um quadrado de cada vez.',
        'Se pisar fora do caminho, o professor diz "Bum!", e ela volta para o fim da fila.',
        'A equipa precisa de memorizar os acertos e os erros.',
        'Vence a primeira a completar a travessia.',
      ],
      professor: 'Pede a um ajudante que controle a outra grelha e não permite anotações.',
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral e dicas de cada ano
  notas = [
    {
      ano: '1',
      objetivoGeral:
        'Promover a cooperação, o desenvolvimento motor e a convivência através de desafios em equipa, ensinando a criança a respeitar regras e a lidar com a vitória e a derrota, com a mediação do professor.',
      dicas: [
        'Ser o professor a formar as equipas, para ninguém ficar para o fim na escolha.',
        'Misturar os grupos a cada jogo, para não ganhar sempre a mesma equipa.',
        'Dar pontos extra pelo apoio, respeito e ajuda aos colegas.',
        'Terminar com um cumprimento entre as equipas: "Bom jogo!"',
      ],
    },
    {
      ano: '2',
      objetivoGeral:
        'Desenvolver a cooperação, o movimento e o raciocínio através de desafios em equipa, reforçando a leitura e o cálculo e ensinando a criança a lidar com a vitória e a derrota, com a mediação do professor.',
      dicas: [
        'Equilibrar as equipas, misturando crianças mais rápidas com as que leem ou calculam bem.',
        'Mudar os grupos a cada jogo.',
        'Valorizar a atitude, com pontos extra por respeito e ajuda.',
        'Terminar com um cumprimento entre as equipas.',
      ],
    },
  ];

  // Só as notas do ano escolhido, ou todas se não houver ano
  notasDoAno = computed(() => this.notas.filter((nota) => !this.ano() || nota.ano === this.ano()));
}
