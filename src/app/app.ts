import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { categorias } from './categorias';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Categorias do menu
  categorias = categorias;

  // Diz se o menu está aberto no telemóvel
  menuAberto = signal(false);

  // Abre o menu se estiver fechado e fecha-o se estiver aberto
  mudarMenu() {
    this.menuAberto.update((aberto) => !aberto);
  }

  // Sobe devagar até ao topo da página
  subir() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
