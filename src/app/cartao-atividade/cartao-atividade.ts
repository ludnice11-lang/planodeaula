import { Component, computed, input } from '@angular/core';
import { Atividade } from '../infancia/atividades';
import { salas } from '../infancia/salas';
import { temas } from '../infancia/temas';

// Cartão usado na página da sala e na página do tema
@Component({
  selector: 'app-cartao-atividade',
  styleUrl: './cartao-atividade.css',
  templateUrl: './cartao-atividade.html',
})
export class CartaoAtividade {
  atividade = input.required<Atividade>();

  // Troca os endereços pelos nomes, por exemplo "natal" por "Natal"
  sala = computed(() => salas.find((sala) => sala.endereco === this.atividade().sala)?.nome);
  tema = computed(() => temas.find((tema) => tema.endereco === this.atividade().tema)?.nome);
}
