import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-jogos',
  styleUrl: './jogos.css',
  templateUrl: './jogos.html',
})
export class Jogos {
  // Ano que vem do endereço (vazio em /jogos)
  ano = input<string>();

  // Tipos de jogos que aparecem na página
  tipos = [
    {
      nome: 'Jogos de sala de aula',
      descricao: 'Para jogar dentro da sala.',
      link: 'sala-de-aula',
    },
    {
      nome: 'Jogos ao ar livre',
      descricao: 'Para o recreio e outros espaços abertos.',
      link: 'ar-livre',
    },
    { nome: 'Jogos de grupo', descricao: 'Para jogar em equipa.', link: 'grupo' },
    {
      nome: 'Jogos de tabuleiro',
      descricao: 'Para jogar à mesa, com peças ou dados.',
      link: 'tabuleiro',
    },
    { nome: 'Constrói o teu próprio jogo', descricao: 'Ideias para os alunos criarem um jogo.' },
  ];
}
