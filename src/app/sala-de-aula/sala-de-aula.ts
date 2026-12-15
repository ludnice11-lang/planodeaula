import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-sala-de-aula',
  styleUrl: './sala-de-aula.css',
  templateUrl: './sala-de-aula.html',
})
export class SalaDeAula {
  // Jogos que aparecem na página
  jogos = [
    {
      nome: 'Que bicho sou eu?',
      turma: '1.º ano',
      organizacao: 'Em círculo',
      material: 'Desenhos ou figuras de animais',
      passos: [
        'Uma criança senta no centro, de costas para o quadro.',
        'O professor prende a figura de um animal no quadro, e só a turma vê.',
        'Os colegas levantam a mão e dão uma dica cada: "Ele mora na água", "Ele é grande".',
        'A criança tem 3 chances para adivinhar. Depois, troca com um colega.',
      ],
      professor: 'Escolhe quem fala e ajuda com perguntas, como "Que som ele faz?".',
      tituloExemplos: 'Figuras',
      exemplos: [
        'gato',
        'cachorro',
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
      nome: 'Desenhe e adivinhe',
      turma: '1.º ano',
      organizacao: 'Duas equipes',
      material: 'Quadro e giz ou caneta',
      passos: [
        'O professor fala uma palavra no ouvido de uma criança.',
        'Ela desenha no quadro, sem falar.',
        'A equipe dela tenta adivinhar em cerca de 1 minuto. Se não conseguir, a outra equipe tenta.',
        'Cada acerto vale uma estrela no quadro.',
        'No final, o professor escreve a palavra, e todos leem juntos e batem palmas para cada sílaba: BO-LA.',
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
      turma: '1.º ano',
      organizacao: 'Em círculo',
      material: 'Nenhum',
      passos: [
        'O professor diz uma frase.',
        'Se for verdade, as crianças fazem joinha para cima. Se for mentira, joinha para baixo.',
        'Uma criança explica a resposta.',
        'Depois de algumas rodadas, quem quiser inventa uma frase para a turma.',
      ],
      tituloExemplos: 'Frases',
      exemplos: [
        'O peixe vive na água. (verdade)',
        'A vaca bota ovo. (mentira)',
        'O gelo é quente. (mentira)',
        'A semana tem 7 dias. (verdade)',
        'O cachorro tem 4 patas. (verdade)',
        '2 + 2 é igual a 5. (mentira)',
      ],
    },
  ];

  // Dicas para o professor
  dicas = [
    'Jogue por 10 a 15 minutos e pare enquanto ainda está divertido.',
    'Faça uma rodada de teste antes de valer.',
    'Deixe a criança tímida chamar um amigo para ajudar.',
    'Termine com palmas para todos, sem destacar quem perdeu.',
  ];
}
