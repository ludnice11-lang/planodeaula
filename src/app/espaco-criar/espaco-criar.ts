import { Component, computed, input } from '@angular/core';
import { ideias } from './ideias';

@Component({
  selector: 'app-espaco-criar',
  styleUrl: './espaco-criar.css',
  templateUrl: './espaco-criar.html',
})
export class EspacoCriar {
  // Ano que a página de leitura envia
  ano = input<string>();

  // Só as ideias do ano escolhido
  ideiasDoAno = computed(() => ideias.filter((ideia) => ideia.ano === this.ano()));

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver o gosto e o hábito da leitura por meio de experiências criativas, partilhadas e adequadas a cada idade, promovendo a compreensão, a imaginação, a expressão e a autonomia dos alunos.';

  dicas = [
    { nome: 'Deixar escolher', texto: 'quem escolhe o livro lê com mais vontade.' },
    {
      nome: 'Aceitar todos os formatos',
      texto: 'banda desenhada, poesia, revistas e livros sobre animais também contam.',
    },
    { nome: 'Não dar nota a tudo', texto: 'algumas leituras devem ser só por prazer.' },
    {
      nome: 'TPC sem pressão',
      texto: 'dar vários dias, usar materiais simples e não depender da ajuda da família.',
    },
    {
      nome: 'Livros para todos',
      texto: 'permitir levar livros da biblioteca, pois nem todas as crianças os têm em casa.',
    },
    { nome: 'Dar o exemplo', texto: 'o professor também partilha o que está a ler.' },
  ];
}
