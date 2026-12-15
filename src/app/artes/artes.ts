import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-artes',
  // Usa o mesmo visual dos cartões da página de Jogos
  styleUrl: '../jogos/jogos.css',
  templateUrl: './artes.html',
})
export class Artes {
  // Ano que vem do endereço (vazio em /artes)
  ano = input<string>();

  // Atividades que aparecem na página
  atividades = [
    {
      nome: 'Constrói o teu próprio jogo',
      descricao: 'Ideias para os alunos criarem um jogo com material reciclado.',
    },
  ];
}
