import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-matematica',
  templateUrl: './matematica.html',
})
export class Matematica {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Contar, comparar e somar',
    'Dezenas, medidas e primeiros grupos',
    'Multiplicar, dividir e representar',
    'Resolver problemas reais',
    'Investigar e aplicar',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver o raciocínio lógico e a compreensão dos conceitos matemáticos através de experiências práticas, incentivando a investigação, a resolução de problemas, a comunicação de ideias e a confiança para aprender, com a mediação do professor.';

  dicas = [
    'Do concreto ao papel: primeiro manipular, depois desenhar e só então escrever a conta.',
    'Pergunta-chave: "Como pensaste?" vale mais do que "Quanto deu?".',
    'Erro: usá-lo para investigar, sem expor a criança.',
    'Níveis: aumentar ou diminuir os números conforme o grupo.',
    'Adaptação: os conteúdos de cada ano podem variar. Confirmar com o programa da escola.',
  ];
}
