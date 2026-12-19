import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EspacoCriar } from '../espaco-criar/espaco-criar';
import { guias } from './guias';
import { grupos } from './livros';

@Component({
  imports: [EspacoCriar, RouterLink],
  selector: 'app-leitura',
  styleUrl: './leitura.css',
  templateUrl: './leitura.html',
})
export class Leitura {
  // Ano que vem do endereço
  ano = input<string>();

  // Só os livros e os conselhos do ano escolhido
  gruposDoAno = computed(() => grupos.filter((grupo) => grupo.ano === this.ano()));
  guiasDoAno = computed(() => guias.filter((guia) => guia.ano === this.ano()));

  // Frase de cada ano, por baixo do título
  introducoes = [
    'Livros com valores, para ler em voz alta e conversar com a turma.',
    'Livros com valores, para ler em conjunto, ler algumas partes sozinho e escrever sobre a história.',
    'Livros com valores, para debater, ler em grupo e comparar personagens.',
    'Livros com valores, para ler por capítulos, em voz alta ou em pequenos grupos, ao longo de várias semanas.',
    'Livros com valores, para trabalhar em conjunto nas várias disciplinas do 2.º ciclo.',
  ];
  introducao = computed(() => this.introducoes[Number(this.ano()) - 1]);
}
