import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Turmas que aparecem na página
  turmas = ['1.º ano', '2.º ano', '3.º ano', '4.º ano', '5.º ano'];
}
