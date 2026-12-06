import { Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav>
      <div class="logo"><h4>Блог</h4></div>
      <ul class="nav-links" [class.nav-active]="menuOpen()">
        @for (link of links(); track link.path) {
          <li [style.animation]="linkStyle($index)">
            <a [routerLink]="link.path" [routerLinkActive]="'active'">{{ link.label }}</a>
          </li>
        }
      </ul>
      <div class="lang-switcher">
        @for (lang of langs; track lang) {
          <button [class.active]="lang === langService.currentLang()" (click)="langService.setLang(lang)">{{ lang.toUpperCase() }}</button>
        }
      </div>
      <div class="burger" [class.toggle]="menuOpen()" (click)="toggleMenu()">
        <div class="line1"></div>
        <div class="line2"></div>
        <div class="line3"></div>
      </div>
    </nav>
  `,
  styles: ``,
})
export class NavbarComponent {
  menuOpen = signal(false);

  langs = ['ru', 'en', 'it'] as const;

  links = computed(() => [
    { path: '/', label: this.langService.nav().home },
    { path: '/about', label: this.langService.nav().about },
    { path: '/projects', label: this.langService.nav().projects },
    { path: '/articles', label: this.langService.nav().articles },
    { path: '/thoughts', label: this.langService.nav().thoughts },
    { path: '/chat', label: this.langService.nav().chat },
  ]);

  constructor(public langService: LanguageService) {}

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  linkStyle(index: number): string {
    if (!this.menuOpen()) return '';
    return `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;
  }
}
