import { Component } from '@angular/core';

@Component({
  selector: 'app-jogos',
  styleUrl: './jogos.css',
  templateUrl: './jogos.html',
})
export class Jogos {
  // Tipos de jogos que aparecem na página
  tipos = [
    { nome: 'Jogos de sala de aula', descricao: 'Para jogar dentro da sala.' },
    { nome: 'Jogos ao ar livre', descricao: 'Para o recreio e outros espaços abertos.' },
    { nome: 'Jogos de grupo', descricao: 'Para jogar em equipa.' },
    { nome: 'Jogos de tabuleiro', descricao: 'Para jogar à mesa, com peças ou dados.' },
    { nome: 'Constrói o teu próprio jogo', descricao: 'Ideias para os alunos criarem um jogo.' },
  ];
}
