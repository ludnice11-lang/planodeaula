import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-sala-de-aula',
  styleUrl: './sala-de-aula.css',
  templateUrl: './sala-de-aula.html',
})
export class SalaDeAula {
  // Ano que vem do endereço (vazio em /jogos/sala-de-aula)
  ano = input<string>();

  // Todos os jogos de sala de aula
  jogos = [
    {
      nome: 'Que bicho sou eu?',
      ano: '1',
      organizacao: 'Em círculo',
      material: 'Desenhos ou figuras de animais',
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

  // Dicas para o professor
  dicas = [
    'Jogar durante 10 a 15 minutos e parar enquanto ainda está divertido.',
    'Fazer uma ronda de teste antes de começar a contar.',
    'Deixar a criança tímida chamar um amigo para ajudar.',
    'Terminar com palmas para todos, sem destacar quem perdeu.',
  ];
}
