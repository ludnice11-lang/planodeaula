import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { salas } from '../infancia/salas';

// Página de uma sala
@Component({
  imports: [RouterLink],
  selector: 'app-sala-infancia',
  templateUrl: './sala-infancia.html',
})
export class SalaInfancia {
  // Sala que vem do endereço
  sala = input<string>();

  // Procura na lista a sala escolhida
  salaEscolhida = computed(() => salas.find((sala) => sala.endereco === this.sala()));
}
