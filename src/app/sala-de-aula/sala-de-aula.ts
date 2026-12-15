import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo, Jogo } from '../cartao-jogo/cartao-jogo';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-sala-de-aula',
  templateUrl: './sala-de-aula.html',
})
export class SalaDeAula {
  // Ano que vem do endereço (vazio em /jogos/sala-de-aula)
  ano = input<string>();

  // Todos os jogos de sala de aula
  jogos: Jogo[] = [
    {
      nome: 'Que bicho sou eu?',
      ano: '1',
      organizacao: 'Em círculo',
      material: 'Desenhos ou figuras de animais',
      objetivo:
        'Desenvolver a linguagem oral e o raciocínio lógico, levando a criança a descrever características dos animais e a relacionar informações para chegar a uma resposta.',
      desenvolve: [
        'Expressão oral e vocabulário',
        'Escuta atenta',
        'Memória e associação de ideias',
        'Conhecimento sobre os animais (onde vivem, sons, tamanho)',
        'Respeito pela vez de falar',
      ],
      passos: [
        'Uma criança senta-se no centro, de costas para o quadro.',
        'O professor cola a figura de um animal no quadro, e só a turma a vê.',
        'Os colegas põem a mão no ar e cada um dá uma pista: "Vive na água", "É grande".',
        'A criança tem 3 tentativas para adivinhar. Depois, troca com um colega.',
      ],
      professor: 'Escolhe quem fala e ajuda com perguntas, como "Que som faz?".',
      tituloExemplos: 'Figuras',
      exemplos: [
        'gato',
        'cão',
        'vaca',
        'leão',
        'peixe',
        'sapo',
        'elefante',
        'macaco',
        'galinha',
        'borboleta',
      ],
    },
    {
      nome: 'Desenha e adivinha',
      ano: '1',
      organizacao: 'Duas equipas',
      material: 'Quadro e giz ou marcador',
      objetivo:
        'Estimular a criatividade e a comunicação através do desenho, apoiando a aprendizagem da leitura e da escrita com a leitura em conjunto das palavras e a divisão em sílabas.',
      desenvolve: [
        'Motricidade fina (movimentos pequenos e precisos das mãos)',
        'Criatividade e imaginação',
        'Consciência fonológica (perceber os sons e as sílabas das palavras)',
        'Relação entre imagem, fala e escrita',
        'Trabalho em equipa e cooperação',
      ],
      passos: [
        'O professor diz uma palavra ao ouvido de uma criança.',
        'Ela desenha no quadro, sem falar.',
        'A equipa dela tenta adivinhar em cerca de 1 minuto. Se não conseguir, tenta a outra equipa.',
        'Cada acerto vale uma estrela no quadro.',
        'No fim, o professor escreve a palavra, e todos leem juntos e batem uma palma por cada sílaba: BO-LA.',
      ],
      tituloExemplos: 'Palavras',
      exemplos: [
        'bola',
        'casa',
        'sol',
        'gato',
        'flor',
        'peixe',
        'bolo',
        'lua',
        'pato',
        'uva',
        'árvore',
        'barco',
      ],
    },
    {
      nome: 'Verdade ou mentira?',
      ano: '1',
      organizacao: 'Em círculo',
      material: 'Nenhum',
      objetivo:
        'Desenvolver o pensamento crítico e a argumentação, incentivando a criança a analisar uma informação, tomar uma decisão e explicar a sua resposta.',
      desenvolve: [
        'Atenção e compreensão oral',
        'Raciocínio lógico',
        'Argumentação (explicar o porquê da resposta)',
        'Revisão de conhecimentos de Estudo do Meio, de Matemática e do dia a dia',
        'Autoconfiança para falar em público e respeito pela opinião dos colegas',
      ],
      passos: [
        'O professor diz uma frase.',
        'Se for verdade, as crianças põem o polegar para cima. Se for mentira, põem o polegar para baixo.',
        'Uma criança explica a resposta.',
        'Depois de algumas rondas, quem quiser inventa uma frase para a turma.',
      ],
      tituloExemplos: 'Frases',
      exemplos: [
        'O peixe vive na água. (verdade)',
        'A vaca põe ovos. (mentira)',
        'O gelo é quente. (mentira)',
        'A semana tem 7 dias. (verdade)',
        'O cão tem 4 patas. (verdade)',
        '2 + 2 é igual a 5. (mentira)',
      ],
    },
  ];

  // Só os jogos do ano escolhido, ou todos se não houver ano
  jogosDoAno = computed(() => this.jogos.filter((jogo) => !this.ano() || jogo.ano === this.ano()));

  // Objetivo geral para o plano de aula
  objetivoGeral =
    'Promover a aprendizagem de forma lúdica (a brincar), favorecendo a linguagem oral, o raciocínio, a socialização e a participação de todos os alunos, com a mediação do professor.';

  // Dicas para o professor
  dicas = [
    'Jogar durante 10 a 15 minutos e parar enquanto ainda está divertido.',
    'Fazer uma ronda de teste antes de começar a contar.',
    'Deixar a criança tímida chamar um amigo para ajudar.',
    'Terminar com palmas para todos, sem destacar quem perdeu.',
  ];
}
