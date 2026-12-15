import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-artes',
  // Usa o mesmo visual dos cartões da página de Jogos
  styleUrl: '../jogos/jogos.css',
  templateUrl: './artes.html',
})
export class Artes {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Explorar cores, formas e texturas',
    'Misturar e construir',
    'Inventar e contar com a arte',
    'Conhecer técnicas e artistas',
    'Criar com intenção e mensagem',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver a criatividade, a sensibilidade e a expressão através de diferentes técnicas artísticas, incentivando a reutilização de materiais, a consciência ambiental e a valorização do próprio trabalho e do trabalho do outro, com a mediação do professor.';

  dicas = [
    'Cantinho dos reciclados: separar caixas com etiquetas (tampas, rolos, papéis, tecidos) e pedir ajuda às famílias.',
    'Higiene: usar só materiais limpos e secos. Evitar embalagens de produtos de limpeza.',
    'Segurança: cortes difíceis, x-ato e cola quente são tarefas do professor. No 1.º e no 2.º ano, atenção às peças pequenas.',
    'Alergias: confirmar antes de usar caixas de ovos ou embalagens de alimentos.',
    'Liberdade: mostrar um exemplo, mas não pedir cópias. Cada obra deve ser diferente.',
    'Exposição: mostrar todos os trabalhos, com nome e título.',
  ];
}
