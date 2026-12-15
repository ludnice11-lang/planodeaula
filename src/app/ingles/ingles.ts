import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-ingles',
  templateUrl: './ingles.html',
})
export class Ingles {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Ouvir, brincar e repetir',
    'Dizer do que gosto',
    'Primeiras conversas e palavras escritas',
    'Comunicar em situações reais',
    'Criar, investigar e apresentar',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Despertar o gosto pela língua inglesa e desenvolver a compreensão, a oralidade, a leitura e a escrita por meio de jogos, teatro, música e projetos, promovendo a confiança para comunicar e o respeito por outras culturas, com a mediação do professor.';

  dicas = [
    'Primeiro ouvir: no 1.º e no 2.º ano, dar prioridade a ouvir e falar, com pouca escrita.',
    'Gestos e imagens: ajudam a compreender sem traduzir tudo.',
    'Rotina em inglês: usar sempre "Hello", "Listen", "Sit down", "Well done!".',
    'Erro sem medo: repetir a frase de forma correta, com naturalidade, em vez de interromper.',
    'Pares e grupos: assim, todos falam mais.',
    'Pronúncia: usar áudios ou vídeos adequados à idade, com falantes de vários países.',
    'Programa: em Portugal, o Inglês é obrigatório a partir do 3.º ano. No 1.º e no 2.º, estas propostas servem como iniciação.',
  ];
}
