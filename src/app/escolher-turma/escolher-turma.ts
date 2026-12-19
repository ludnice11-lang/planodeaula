import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LivroDestaque } from '../livro-destaque/livro-destaque';

@Component({
  imports: [LivroDestaque, RouterLink],
  selector: 'app-escolher-turma',
  // Usa os mesmos botões da página de início
  styleUrl: '../inicio/inicio.css',
  templateUrl: './escolher-turma.html',
})
export class EscolherTurma {
  // Vêm das rotas: o nome da categoria e o seu endereço
  titulo = input<string>();
  categoria = input<string>();

  turmas = [1, 2, 3, 4, 5];
}
