import { Component, input } from '@angular/core';

// Informações de cada jogo (o ? marca as que podem faltar)
export interface Jogo {
  nome: string;
  ano: string;
  tipo?: string;
  organizacao: string;
  material: string;
  objetivo: string;
  desenvolve: string[];
  descricao?: string;
  passos?: string[];
  professor?: string;
  tituloExemplos?: string;
  exemplos?: string[];
}

@Component({
  selector: 'app-cartao-jogo',
  styleUrl: './cartao-jogo.css',
  templateUrl: './cartao-jogo.html',
})
export class CartaoJogo {
  // Jogo que a página envia para o cartão
  jogo = input.required<Jogo>();

  // Título dos passos, que cada página pode mudar
  tituloPassos = input('Como jogar');
}
