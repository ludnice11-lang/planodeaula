import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Página das categorias que ainda não têm conteúdo
@Component({
  imports: [RouterLink],
  selector: 'app-em-breve',
  templateUrl: './em-breve.html',
})
export class EmBreve {
  // Ano que vem do endereço
  ano = input<string>();

  // Nome da categoria, que vem das rotas
  titulo = input<string>();
}
