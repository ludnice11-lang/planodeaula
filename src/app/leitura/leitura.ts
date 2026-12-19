import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { grupos } from './livros';

@Component({
  imports: [RouterLink],
  selector: 'app-leitura',
  styleUrl: './leitura.css',
  templateUrl: './leitura.html',
})
export class Leitura {
  // Ano que vem do endereço
  ano = input<string>();

  // Só os livros do ano escolhido
  gruposDoAno = computed(() => grupos.filter((grupo) => grupo.ano === this.ano()));

  // Servem para todos os anos
  passos = [
    { nome: 'Antes', texto: 'mostrar a capa e perguntar: "O que vai acontecer?"' },
    {
      nome: 'Durante',
      texto: 'parar num momento importante: "Como se sente esta personagem?"',
    },
    { nome: 'Depois', texto: 'conversar, fazer a atividade e ligar à vida da turma.' },
    {
      nome: 'Compromisso',
      texto: 'escolher uma ação para a semana, como convidar alguém que está sozinho.',
    },
  ];

  dicas = [
    'Nunca usar um aluno como exemplo ao falar de racismo, diferença ou bullying.',
    'Não guardar estes temas para um só dia: distribuir os livros ao longo do ano.',
    'Ler o livro completo antes, para preparar respostas a perguntas difíceis.',
  ];
}
