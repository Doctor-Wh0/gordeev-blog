import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>404</h1>
      <p>Страница не найдена</p>
      <a routerLink="/">На главную</a>
    </div>
  `,
  styles: `
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      gap: 1rem;
      text-align: center;
    }
    .not-found h1 {
      font-size: 5rem;
      margin: 0;
      color: #2563eb;
    }
    .not-found p {
      font-size: 1.2rem;
      color: #6b6b6b;
      margin: 0;
    }
    .not-found a {
      margin-top: 1rem;
      padding: 0.6rem 1.5rem;
      background: #2563eb;
      color: #fff;
      text-decoration: none;
      border-radius: 4px;
    }
  `,
})
export class NotFoundComponent {}
