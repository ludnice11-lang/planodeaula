import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoAtividade } from '../cartao-atividade/cartao-atividade';
import { atividades } from '../infancia/atividades';
import { guiasTemas } from '../infancia/guias-temas';
import { temas } from '../infancia/temas';

// Página de um tema, com atividades de todas as salas
@Component({
  imports: [CartaoAtividade, RouterLink],
  selector: 'app-tema-infancia',
  templateUrl: './tema-infancia.html',
})
export class TemaInfancia {
  // Tema que vem do endereço
  tema = input<string>();

  temaEscolhido = computed(() => temas.find((tema) => tema.endereco === this.tema()));
  guia = computed(() => guiasTemas.find((guia) => guia.tema === this.tema()));
  atividadesDoTema = computed(() =>
    atividades.filter((atividade) => atividade.tema === this.tema()),
  );
}
