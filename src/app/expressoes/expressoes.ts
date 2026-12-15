import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-expressoes',
  templateUrl: './expressoes.html',
})
export class Expressoes {
  // Ano que vem do endereço
  ano = input<string>();
}
