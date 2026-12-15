import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-moral-catolica',
  templateUrl: './moral-catolica.html',
})
export class MoralCatolica {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'A alegria de ser amado e de ter amigos',
    'Aprender com Jesus',
    'Histórias que ensinam a viver',
    'Escolher o bem',
    'Viver com sentido e em comunidade',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Promover o crescimento pessoal, ético e espiritual dos alunos por meio do conhecimento da mensagem cristã, da cultura e do património, incentivando a fraternidade, a solidariedade, o diálogo e o respeito por todas as pessoas e religiões, com a mediação do professor.';

  dicas = [
    'Respeito pela liberdade: convidar à reflexão, sem obrigar ninguém a rezar ou a falar da sua fé.',
    'Diversidade: acolher alunos de outras religiões ou sem religião.',
    'Famílias: usar expressões abertas, como "quem cuida de mim", pois as realidades são diferentes.',
    'Textos bíblicos: usar versões adaptadas à idade e conversar sobre o sentido da história.',
    'Momentos calmos: terminar com um minuto de silêncio, música ou gratidão.',
    'Programa oficial: confirmar os temas de cada ano no programa de EMRC, pois estas propostas são complementares.',
  ];
}
