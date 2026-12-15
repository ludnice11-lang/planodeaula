import { Component } from '@angular/core';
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

  // Sobe devagar até ao topo da página
  subir() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
