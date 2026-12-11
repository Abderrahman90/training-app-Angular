import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-page-not-found',
  template: `
    <div class="not-found">
      <h2>404</h2>
      <p>Cette page n'existe pas.</p>
      <a routerLink="/list">Retour à la liste des sessions</a>
    </div>
  `,
  styles: [`
    .not-found { padding: 40px 10px; color: #ffffff; text-align: center; }
    h2 { margin: 0; font-size: 4em; }
    a { color: #9fc3ff; }
  `],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class PageNotFoundComponent {}
