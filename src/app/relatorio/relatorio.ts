import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { salas } from '../relatorios/salas';
import { textos } from './textos';

// Página dos relatórios de uma sala
@Component({
  imports: [RouterLink],
  selector: 'app-relatorio',
  styleUrl: './relatorio.css',
  templateUrl: './relatorio.html',
})
export class Relatorio {
  // Sala que vem do endereço
  sala = input<string>();

  // Procura na lista a sala escolhida
  salaEscolhida = computed(() => salas.find((sala) => sala.endereco === this.sala()));

  // Textos dessa sala. Se ainda não existirem, a página mostra "Em breve"
  texto = computed(() => textos.find((texto) => texto.sala === this.sala()));
}
