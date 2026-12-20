import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoAtividade } from '../cartao-atividade/cartao-atividade';
import { atividades } from '../infancia/atividades';
import { guias } from '../infancia/guias';
import { salas } from '../infancia/salas';

// Página de uma sala
@Component({
  imports: [CartaoAtividade, RouterLink],
  selector: 'app-sala-infancia',
  templateUrl: './sala-infancia.html',
})
export class SalaInfancia {
  // Sala que vem do endereço
  sala = input<string>();

  // Procura na lista a sala escolhida
  salaEscolhida = computed(() => salas.find((sala) => sala.endereco === this.sala()));

  // Atividades e dicas dessa sala
  atividadesDaSala = computed(() =>
    atividades.filter((atividade) => atividade.sala === this.sala()),
  );
  guia = computed(() => guias.find((guia) => guia.sala === this.sala()));
}
