import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { salas } from './salas';

// Página com a lista das salas
@Component({
  imports: [RouterLink],
  selector: 'app-infancia',
  styleUrl: '../jogos/jogos.css',
  templateUrl: './infancia.html',
})
export class Infancia {
  salas = salas;
}
