import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  // Turmas que aparecem na página
  turmas = ['1.º ano', '2.º ano', '3.º ano', '4.º ano', '5.º ano'];
}
