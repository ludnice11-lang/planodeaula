import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: appConfig.providers,
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Planos de Aula');
  });

  // Cada categoria do menu pede a turma e depois abre a categoria nessa turma
  it('should ask for the year after choosing a category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const categorias = [
      ['expressoes', 'Expressões Dramáticas'],
      ['artes', 'Artes'],
      ['jogos', 'Jogos'],
      ['matematica', 'Matemática'],
      ['estudo-do-meio', 'Estudo do Meio'],
      ['portugues', 'Português'],
      ['atividade-fisica', 'Atividade Física e Desportiva'],
      ['cidadania', 'Cidadania e Desenvolvimento'],
      ['moral-catolica', 'Educação Moral e Religiosa Católica'],
      ['leitura', 'Indicações de Leitura'],
    ];
    for (const [endereco, titulo] of categorias) {
      compiled.querySelector<HTMLAnchorElement>('.menu a[href="/' + endereco + '"]')?.click();
      await fixture.whenStable();
      expect(compiled.querySelector('main h2')?.textContent).toBe(titulo);
      expect(compiled.querySelectorAll('.turmas a').length).toBe(5);

      compiled.querySelectorAll<HTMLAnchorElement>('.turmas a')[1].click();
      await fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/turma/2/' + endereco);
      expect(compiled.querySelector('main h2')?.textContent).toBe(titulo + ' do 2.º ano');
    }
  });

  // Vai do início até aos jogos do 1.º ano
  it('should open the games of the 1st year', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    for (const link of ['.turmas a', '.categorias a[href$="jogos"]', '.tipos a']) {
      compiled.querySelector<HTMLAnchorElement>(link)?.click();
      await fixture.whenStable();
    }
    expect(TestBed.inject(Router).url).toBe('/turma/1/jogos/sala-de-aula');
    expect(compiled.querySelectorAll('.jogo').length).toBe(3);

    // O link de voltar mantém a turma
    compiled.querySelector<HTMLAnchorElement>('main a')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/turma/1/jogos');
  });

  // As turmas sem jogos mostram um aviso
  it('should show a message when there are no games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/6/jogos/sala-de-aula');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.jogo').length).toBe(0);
    expect(compiled.querySelector('main')?.textContent).toContain('Ainda não há jogos');
  });

  // Abre os jogos ao ar livre pelo cartão da turma
  it('should open the outdoor games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/1/jogos');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.tipos a[href$="ar-livre"]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/turma/1/jogos/ar-livre');
    expect(compiled.querySelectorAll('.jogo').length).toBe(3);
    expect(compiled.querySelector('main')?.textContent).toContain('Travessia do rio');
  });

  // Abre os jogos de grupo pelo cartão da turma
  it('should open the group games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/1/jogos');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.tipos a[href$="grupo"]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/turma/1/jogos/grupo');
    expect(compiled.querySelectorAll('.jogo').length).toBe(3);
    expect(compiled.querySelector('main')?.textContent).toContain('Tração à corda');
  });

  // Abre os jogos de tabuleiro pelo cartão da turma
  it('should open the board games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/1/jogos');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.tipos a[href$="tabuleiro"]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/turma/1/jogos/tabuleiro');
    expect(compiled.querySelectorAll('.jogo').length).toBe(3);

    // Estes jogos têm descrição em vez de passos
    expect(compiled.querySelector('main')?.textContent).toContain('Como é:');
    expect(compiled.querySelector('main')?.textContent).not.toContain('Como jogar');
  });

  // Abre Artes pela turma
  it('should open the Artes page', async () => {
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    await TestBed.inject(Router).navigateByUrl('/turma/1');
    await fixture.whenStable();
    compiled.querySelector<HTMLAnchorElement>('.categorias a[href$="artes"]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/turma/1/artes');
    expect(compiled.querySelector('main h2')?.textContent).toBe('Artes do 1.º ano');
    expect(compiled.querySelector('main')?.textContent).toContain('Constrói o teu próprio jogo');
  });

  // O 2.º ano mostra só os seus jogos e as suas dicas
  it('should show only the 2nd year games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/2/jogos/sala-de-aula');
    await fixture.whenStable();
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    expect(main?.querySelectorAll('.jogo').length).toBe(3);
    expect(main?.textContent).toContain('Forca do foguetão');
    expect(main?.textContent).toContain('Dicas para o 2.º ano');
    expect(main?.textContent).not.toContain('Dicas para o 1.º ano');
  });

  // O 2.º ano mostra só os seus jogos ao ar livre
  it('should show only the 2nd year outdoor games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/2/jogos/ar-livre');
    await fixture.whenStable();
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    expect(main?.querySelectorAll('.jogo').length).toBe(3);
    expect(main?.textContent).toContain('Macaca das contas');
    expect(main?.textContent).toContain('Dicas para o recreio do 2.º ano');
    expect(main?.textContent).not.toContain('Dicas para o recreio do 1.º ano');
  });

  // O 2.º ano mostra só os seus jogos de grupo
  it('should show only the 2nd year group games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/2/jogos/grupo');
    await fixture.whenStable();
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    expect(main?.querySelectorAll('.jogo').length).toBe(3);
    expect(main?.textContent).toContain('Lenço dos números');
    expect(main?.textContent).toContain('Dicas para uma disputa saudável no 2.º ano');
    expect(main?.textContent).not.toContain('Dicas para uma disputa saudável no 1.º ano');
  });

  // O 2.º ano mostra só os seus jogos de tabuleiro
  it('should show only the 2nd year board games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/2/jogos/tabuleiro');
    await fixture.whenStable();
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    expect(main?.querySelectorAll('.jogo').length).toBe(3);
    expect(main?.textContent).toContain('Dominó');
    expect(main?.textContent).toContain('Dicas para organizar a turma do 2.º ano');
    expect(main?.textContent).not.toContain('Dicas para organizar a turma do 1.º ano');
  });

  // O 3.º ano tem 3 jogos de cada tipo
  it('should show the 3rd year games', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const paginas = [
      ['sala-de-aula', 'Debate divertido'],
      ['ar-livre', 'Corda da tabuada'],
      ['grupo', 'Estafeta da frase'],
      ['tabuleiro', 'Batalha Naval'],
    ];
    for (const [tipo, jogo] of paginas) {
      await TestBed.inject(Router).navigateByUrl('/turma/3/jogos/' + tipo);
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(3);
      expect(main?.textContent).toContain(jogo);
    }
  });

  // As dicas do 3.º ano aparecem só na página de Jogos desse ano
  it('should show the 3rd year tips', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/turma/3/jogos');
    await fixture.whenStable();
    expect(main?.textContent).toContain('Dicas para o 3.º ano');
    await TestBed.inject(Router).navigateByUrl('/turma/2/jogos');
    await fixture.whenStable();
    expect(main?.textContent).not.toContain('Dicas para o 3.º ano');
  });

  // O 4.º ano tem 3 jogos de cada tipo e as suas dicas
  it('should show the 4th year games', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const paginas = [
      ['sala-de-aula', 'Número secreto'],
      ['ar-livre', 'Jogo do elástico'],
      ['grupo', 'Puzzle das frações'],
      ['tabuleiro', 'Mancala'],
    ];
    for (const [tipo, jogo] of paginas) {
      await TestBed.inject(Router).navigateByUrl('/turma/4/jogos/' + tipo);
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(3);
      expect(main?.textContent).toContain(jogo);
    }
    await TestBed.inject(Router).navigateByUrl('/turma/4/jogos');
    await fixture.whenStable();
    expect(main?.textContent).toContain('Dicas para o 4.º ano');
    expect(main?.textContent).not.toContain('Dicas para o 3.º ano');
  });

  // O 5.º ano tem 3 jogos de cada tipo e as suas dicas
  it('should show the 5th year games', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const paginas = [
      ['sala-de-aula', 'Leilão de frases'],
      ['ar-livre', 'Golfe com disco'],
      ['grupo', 'Jogo do galo gigante'],
      ['tabuleiro', 'Ticket to Ride'],
    ];
    for (const [tipo, jogo] of paginas) {
      await TestBed.inject(Router).navigateByUrl('/turma/5/jogos/' + tipo);
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(3);
      expect(main?.textContent).toContain(jogo);
    }
    await TestBed.inject(Router).navigateByUrl('/turma/5/jogos');
    await fixture.whenStable();
    expect(main?.textContent).toContain('Dicas para o 5.º ano');
    expect(main?.textContent).not.toContain('Dicas para o 4.º ano');
  });

  // O botão Início volta à página de boas-vindas
  it('should go back to the home page', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/turma/1/jogos');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.menu a[href="/"]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/');
    expect(compiled.querySelector('main h2')?.textContent).toBe('Bem-vindo!');
  });

  // Cada ano tem 10 atividades de Expressões Dramáticas
  it('should show the drama activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'A sopa gigante',
      'Teatro de meias',
      'O cardume',
      'Radionovela',
      'O tribunal dos contos',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/expressoes');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(10);
      expect(main?.textContent).toContain(exemplo);
      expect(main?.textContent).toContain('Como fazer');
    }
  });

  // Cada ano tem 5 atividades de Artes
  it('should show the art activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Carimbos surpresa',
      'Cidade reciclada',
      'Mosaico de tampinhas',
      'Teatro de sombras',
      'Retrato do lixo',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/artes');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Matemática
  it('should show the maths activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Caixa do 10',
      'Fábrica de dezenas',
      'Arquitetos da tabuada',
      'Casa dos sonhos',
      'Escape room da matemática',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/matematica');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Estudo do Meio
  it('should show the environment studies activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'O feijão viajante',
      'Hotel dos insetos',
      'Flutua ou afunda?',
      'Circuito brilhante',
      'Passeio pelo Sistema Solar',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/estudo-do-meio');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Português
  it('should show the Portuguese activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Comboio das sílabas',
      'Hospital das palavras',
      'Fábrica de palavras',
      'Podcast da turma',
      'Clube do livro',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/portugues');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Atividade Física e Desportiva
  it('should show the physical activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Safari dos animais',
      'Polícias do drible',
      'Caça às pulsações',
      'Orientação no recreio',
      'Inventores de desporto',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/atividade-fisica');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Cidadania e Desenvolvimento
  it('should show the citizenship activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Semáforo das emoções',
      'Preciso ou quero?',
      'Assembleia de turma',
      'Mediadores da paz',
      'A ilha sem leis',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/cidadania');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Educação Moral e Religiosa Católica
  it('should show the Catholic moral education activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'O jardim da Criação',
      'Cinco pães e dois peixes',
      'A biblioteca chamada Bíblia',
      'A bússola das escolhas',
      'Repórteres em Belém',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/moral-catolica');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // Cada ano tem 5 atividades de Inglês
  it('should show the English activities of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    const exemplos = [
      'Rainbow hunt',
      'Yummy or yucky?',
      'Monster factory',
      'The crazy café',
      'Dream house tour',
    ];
    for (const [i, exemplo] of exemplos.entries()) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + (i + 1) + '/ingles');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.jogo').length).toBe(5);
      expect(main?.textContent).toContain(exemplo);
    }
  });

  // O botão do rodapé sobe até ao topo
  it('should scroll to the top', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.rodape button')
      ?.click();
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    scrollTo.mockRestore();
  });

  // No telemóvel, o menu abre com o botão e fecha ao escolher uma categoria
  it('should open and close the menu', async () => {
    const fixture = TestBed.createComponent(App);
    const menu = (fixture.nativeElement as HTMLElement).querySelector('.menu');
    await fixture.whenStable();
    expect(menu?.querySelector('ul.aberto')).toBeNull();

    menu?.querySelector('button')?.click();
    await fixture.whenStable();
    expect(menu?.querySelector('ul.aberto')).not.toBeNull();

    menu?.querySelector<HTMLAnchorElement>('a[href="/artes"]')?.click();
    await fixture.whenStable();
    expect(menu?.querySelector('ul.aberto')).toBeNull();
  });

  // O menu abre os relatórios, e cada sala tem a sua página
  it('should show the report rooms', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const nomes = [
      'Creche',
      'Sala de 1 ano',
      'Sala de 2 anos',
      'Sala de 3 anos',
      'Pré-escolar',
      '1.º ano',
    ];
    for (const [i, nome] of nomes.entries()) {
      compiled.querySelector<HTMLAnchorElement>('.menu a[href="/relatorios"]')?.click();
      await fixture.whenStable();
      const links = compiled.querySelectorAll<HTMLAnchorElement>('.tipos a');
      expect(links.length).toBe(6);

      links[i].click();
      await fixture.whenStable();
      expect(compiled.querySelector('main h2')?.textContent).toBe('Relatórios: ' + nome);
    }
  });

  // A creche tem os seus textos. Um endereço errado avisa que a sala não existe
  it('should show the nursery report ideas', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/creche');
    await fixture.whenStable();
    expect(main?.querySelectorAll('.cartao').length).toBe(9);
    expect(main?.querySelectorAll('input[type="checkbox"]').length).toBe(5);
    expect(main?.querySelector('.dicas')?.textContent).toContain('Evitar rótulos');
    expect(main?.textContent).not.toContain('Em breve');

    await TestBed.inject(Router).navigateByUrl('/relatorios/nao-existe');
    await fixture.whenStable();
    expect(main?.textContent).toContain('Sala não encontrada');
  });

  // A sala de 1 ano tem introdução, exemplos e frases a evitar
  it('should show the report ideas for 1-year-olds', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/sala-1-ano');
    await fixture.whenStable();
    expect(main?.querySelector('h2')?.textContent).toBe('Relatórios: Sala de 1 ano');
    expect(main?.querySelector('.introducao')).not.toBeNull();
    expect(main?.querySelectorAll('.cartao').length).toBe(9);
    expect(main?.querySelectorAll('.troca').length).toBe(5);
    expect(main?.textContent).toContain('Empilha blocos');
  });

  // A sala de 2 anos tem os seus próprios textos
  it('should show the report ideas for 2-year-olds', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/sala-2-anos');
    await fixture.whenStable();
    expect(main?.querySelector('h2')?.textContent).toBe('Relatórios: Sala de 2 anos');
    expect(main?.querySelectorAll('.cartao').length).toBe(9);
    expect(main?.querySelectorAll('.troca').length).toBe(6);
    expect(main?.textContent).toContain('Eu Sou Capaz!');
    expect(main?.textContent).not.toContain('Já Sei, Já Consigo!');
  });

  // A sala de 3 anos tem os seus próprios textos
  it('should show the report ideas for 3-year-olds', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/sala-3-anos');
    await fixture.whenStable();
    expect(main?.querySelector('h2')?.textContent).toBe('Relatórios: Sala de 3 anos');
    expect(main?.querySelectorAll('.cartao').length).toBe(9);
    expect(main?.querySelectorAll('.troca').length).toBe(6);
    expect(main?.querySelectorAll('input[type="checkbox"]').length).toBe(7);
    expect(main?.textContent).toContain('Formação Pessoal e Social');
  });

  // O pré-escolar está dividido em 5 partes
  it('should show the preschool report ideas in parts', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/pre-escolar');
    await fixture.whenStable();
    expect(main?.querySelector('h2')?.textContent).toBe('Relatórios: Pré-escolar');
    expect(main?.querySelectorAll('.parte').length).toBe(5);
    expect(main?.querySelectorAll('.cartao').length).toBe(20);
    expect(main?.querySelectorAll('input[type="checkbox"]').length).toBe(8);
    expect(main?.textContent).toContain('Quatro Anos, Mil Ideias');
  });

  // O 1.º ano tem frases para cada situação do aluno
  it('should show the report ideas for the 1st year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/relatorios/1-ano');
    await fixture.whenStable();
    expect(main?.querySelector('h2')?.textContent).toBe('Relatórios: 1.º ano');
    expect(main?.querySelectorAll('.cartao').length).toBe(11);
    expect(main?.querySelectorAll('.troca').length).toBe(6);
    expect(main?.textContent).toContain('Em desenvolvimento:');
    expect(main?.textContent).toContain('Calcula mentalmente');
  });

  it('should show the featured book only in the reading category', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    await TestBed.inject(Router).navigateByUrl('/leitura');
    await fixture.whenStable();
    expect(main?.querySelector('.destaque a')?.getAttribute('href')).toContain('fnac.pt');

    await TestBed.inject(Router).navigateByUrl('/artes');
    await fixture.whenStable();
    expect(main?.querySelector('.destaque')).toBeNull();
  });

  it('should show the books of each year', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    // Ano, livros, notas e um conselho desse ano
    const anos: [number, number, number, string][] = [
      [1, 13, 5, 'Nunca usar um aluno como exemplo'],
      [2, 13, 4, 'Passaporte de leitura'],
      [3, 12, 6, 'Que escolha mudou tudo?'],
      [4, 13, 4, 'Perguntas para debate'],
      [5, 12, 4, 'Vozes que mudam o mundo'],
    ];
    for (const [ano, livros, notas, conselho] of anos) {
      await TestBed.inject(Router).navigateByUrl('/turma/' + ano + '/leitura');
      await fixture.whenStable();
      expect(main?.querySelectorAll('.tema').length).toBe(5);
      expect(main?.querySelectorAll('.livro').length).toBe(livros);
      expect(main?.querySelectorAll('.nota').length).toBe(notas);
      expect(main?.querySelector('.dicas')?.textContent).toContain(conselho);
      expect(main?.querySelector('.criar')?.textContent).toContain(ano + '.º ano');
      expect(main?.querySelectorAll('.criar article').length).toBe(3);
    }
  });

  // O menu abre a Educação de Infância, e cada sala tem a sua página
  it('should open each early childhood room', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const nomes = ['Creche', 'Sala de 1 ano', 'Sala de 2 anos', 'Sala de 3 anos', 'Pré-escolar'];
    for (const [i, nome] of nomes.entries()) {
      compiled.querySelector<HTMLAnchorElement>('.menu a[href="/educacao-de-infancia"]')?.click();
      await fixture.whenStable();
      const links = compiled.querySelectorAll<HTMLAnchorElement>('.tipos a');
      expect(links.length).toBe(5);
      expect(compiled.querySelector('main')?.textContent).toContain('Atividade Temática ou Livre');

      links[i].click();
      await fixture.whenStable();
      expect(compiled.querySelector('main h2')?.textContent).toBe('Educação de Infância: ' + nome);
    }
  });

  // Cada atividade aparece na sua sala e também no seu tema
  it('should show the activities by room and by theme', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');
    // Sala, atividades, cuidados e dicas
    const salas: [string, number, number, number][] = [
      ['creche', 12, 4, 7],
      ['sala-1-ano', 13, 2, 6],
      ['sala-2-anos', 15, 2, 6],
      ['sala-3-anos', 15, 1, 6],
      ['pre-escolar', 15, 1, 6],
    ];
    for (const [sala, total, cuidados, dicas] of salas) {
      await TestBed.inject(Router).navigateByUrl('/educacao-de-infancia/' + sala);
      await fixture.whenStable();
      expect(main?.querySelectorAll('.atividade').length).toBe(total);
      expect(main?.querySelectorAll('.nota').length).toBe(cuidados);
      expect(main?.querySelectorAll('.dicas li').length).toBe(dicas);
    }

    for (let i = 0; i < 12; i++) {
      await TestBed.inject(Router).navigateByUrl('/educacao-de-infancia');
      await fixture.whenStable();
      const temas = main?.querySelectorAll<HTMLAnchorElement>('.turmas a');
      expect(temas?.length).toBe(12);
      const nome = temas?.[i].textContent;

      temas?.[i].click();
      await fixture.whenStable();
      expect(main?.querySelector('h2')?.textContent).toBe('Atividades: ' + nome);
      expect(main?.querySelectorAll('.atividade').length).toBe(
        nome?.startsWith('Motricidade') ? 10 : 5,
      );
      for (const etiqueta of main?.querySelectorAll('.etiqueta') ?? []) {
        expect(etiqueta.textContent).toBe(nome);
      }
    }
  });

  // O menu abre a página das músicas
  it('should open the playlist page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.menu a[href="/playlist"]')?.click();
    await fixture.whenStable();
    expect(compiled.querySelector('main h2')?.textContent).toContain('A Minha Playlist');
  });
});
