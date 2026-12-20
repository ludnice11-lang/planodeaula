import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { salas } from './salas';
import { temas } from './temas';

// Página com a lista das salas e dos temas
@Component({
  imports: [RouterLink],
  selector: 'app-infancia',
  // Usa os cartões dos jogos e os botões das turmas
  styleUrls: ['../jogos/jogos.css', '../inicio/inicio.css'],
  templateUrl: './infancia.html',
})
export class Infancia {
  salas = salas;
  temas = temas;
}
