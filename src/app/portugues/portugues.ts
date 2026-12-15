import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-portugues',
  templateUrl: './portugues.html',
})
export class Portugues {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Sons, letras e primeiras palavras',
    'Ler e escrever com confiança',
    'Textos com princípio, meio e fim',
    'Escrever para públicos diferentes',
    'Pensar, criar e convencer',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver a leitura, a escrita, a oralidade e o conhecimento da língua através de atividades criativas e com sentido, formando alunos capazes de compreender, comunicar e argumentar, com a mediação do professor.';

  dicas = [
    'Leitura diária: ler em voz alta 10 minutos por dia, em todos os anos.',
    'Escrever por etapas: planear, escrever, rever e partilhar.',
    'Correção: escolher 1 ou 2 pontos por texto, em vez de marcar tudo.',
    'Leitor real: textos para colegas, famílias ou murais motivam mais.',
    'Apoio: oferecer imagens, um banco de palavras ou a opção de ditar a ideia.',
  ];
}
