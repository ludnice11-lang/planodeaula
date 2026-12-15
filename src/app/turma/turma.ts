import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categorias } from '../categorias';

@Component({
  imports: [RouterLink],
  selector: 'app-turma',
  styleUrl: './turma.css',
  templateUrl: './turma.html',
})
export class Turma {
  // Ano que vem do endereço, por exemplo /turma/1
  ano = input<string>();

  // Botões que aparecem na página
  categorias = categorias;
}
