import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { salas } from './salas';

// Página com a lista das salas
@Component({
  imports: [RouterLink],
  selector: 'app-relatorios',
  styleUrl: '../jogos/jogos.css',
  templateUrl: './relatorios.html',
})
export class Relatorios {
  salas = salas;
}
