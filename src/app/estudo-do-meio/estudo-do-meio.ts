import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-estudo-do-meio',
  templateUrl: './estudo-do-meio.html',
})
export class EstudoDoMeio {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Eu, a família e o que está perto',
    'Saúde, comunidade e seres vivos',
    'Investigar o lugar e a natureza',
    'Experimentar e compreender',
    'Pensar como cientista e cidadão (Ciências Naturais e História e Geografia de Portugal)',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver a curiosidade e a compreensão do mundo natural e social através da observação, da experimentação e da pesquisa, incentivando o respeito pela natureza, pela história, pela comunidade e pelos outros, com a mediação do professor.';

  dicas = [
    'Caderno de cientista: em cada experiência, registar "O que é que eu acho?", "O que aconteceu?" e "O que aprendi?".',
    'Antes de explicar, perguntar: deixar a criança criar a sua hipótese.',
    'Segurança: cortes, calor e vidro ficam com o professor. Nunca olhar diretamente para o Sol.',
    'Saídas: pedir autorização às famílias e combinar as regras antes.',
  ];
}
