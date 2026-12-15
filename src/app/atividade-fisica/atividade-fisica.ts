import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoJogo } from '../cartao-jogo/cartao-jogo';
import { atividades } from './atividades';

@Component({
  imports: [CartaoJogo, RouterLink],
  selector: 'app-atividade-fisica',
  templateUrl: './atividade-fisica.html',
})
export class AtividadeFisica {
  // Ano que vem do endereço
  ano = input<string>();

  // Só as atividades do ano escolhido
  atividadesDoAno = computed(() => atividades.filter((atividade) => atividade.ano === this.ano()));

  // Tema de cada ano, do 1.º ao 5.º
  temas = [
    'Descobrir o movimento',
    'Combinar movimentos',
    'Superar desafios',
    'Técnica e jogo em equipa',
    'Estratégia, autonomia e espírito desportivo',
  ];
  tema = computed(() => this.temas[Number(this.ano()) - 1]);

  // Servem para todos os anos
  objetivoGeral =
    'Desenvolver as capacidades motoras, a condição física e o gosto pelo desporto, promovendo hábitos saudáveis, a cooperação, a inclusão, a superação pessoal e o respeito pelas regras, com a mediação do professor.';

  dicas = [
    'Estrutura: aquecimento (5 a 10 minutos), parte principal (25 a 30 minutos) e retorno à calma (5 minutos).',
    'Segurança: verificar o piso, o material, os atacadores e os acessórios, como brincos e fios.',
    'Saúde: conhecer as limitações de cada aluno, como asma, e parar se houver dor, tonturas ou falta de ar.',
    'Água e sol: fazer pausas e preferir a sombra nos dias quentes.',
    'Pouca espera: usar grupos pequenos, para todos se mexerem mais.',
    'Inclusão: adaptar a distância, o material ou as regras, sem eliminar ninguém.',
  ];
}
