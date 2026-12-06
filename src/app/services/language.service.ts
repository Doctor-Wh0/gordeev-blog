import { Injectable, signal, computed } from '@angular/core';
import { Lang, NavTranslations, AboutTranslations } from '../i18n/types';
import { navRu, aboutRu, navEn, aboutEn, navIt, aboutIt } from '../i18n';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  currentLang = signal<Lang>('ru');

  nav = computed<NavTranslations>(() => {
    switch (this.currentLang()) {
      case 'en': return navEn;
      case 'it': return navIt;
      default: return navRu;
    }
  });

  about = computed<AboutTranslations>(() => {
    switch (this.currentLang()) {
      case 'en': return aboutEn;
      case 'it': return aboutIt;
      default: return aboutRu;
    }
  });

  setLang(lang: Lang) {
    this.currentLang.set(lang);
    localStorage.setItem('lang', lang);
  }

  constructor() {
    const stored = localStorage.getItem('lang') as Lang | null;
    if (stored && ['ru', 'en', 'it'].includes(stored)) {
      this.currentLang.set(stored);
    }
  }
}
