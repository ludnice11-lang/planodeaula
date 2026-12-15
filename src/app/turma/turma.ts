import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-turma',
  styleUrl: './turma.css',
  templateUrl: './turma.html',
})
export class Turma {
  // Ano que vem do endereço, por exemplo /turma/1
  ano = input<string>();
}
