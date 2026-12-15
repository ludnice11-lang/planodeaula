import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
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

  // Abre a página de Jogos pelo link do menu
  it('should open the Jogos page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.menu a')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/jogos');
    expect(compiled.querySelector('main h2')?.textContent).toBe('Jogos');
  });

  // Abre os jogos de sala de aula pelo cartão
  it('should open the classroom games', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/jogos');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.tipos a')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/jogos/sala-de-aula');
    expect(compiled.querySelectorAll('.jogo').length).toBe(3);
  });
});
