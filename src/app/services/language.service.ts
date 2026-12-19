import { Injectable, signal, computed } from '@angular/core';
import { Lang, HomeTranslations, NavTranslations, AboutTranslations, ThoughtsTranslations } from '../i18n/types';
import { homeRu, navRu, aboutRu, homeEn, navEn, aboutEn, homeIt, navIt, aboutIt, thoughtsRu, thoughtsEn, thoughtsIt } from '../i18n';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  currentLang = signal<Lang>('ru');

  home = computed<HomeTranslations>(() => {
    switch (this.currentLang()) {
      case 'en': return homeEn;
      case 'it': return homeIt;
      default: return homeRu;
    }
  });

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

  thoughts = computed<ThoughtsTranslations>(() => {
    switch (this.currentLang()) {
      case 'en': return thoughtsEn;
      case 'it': return thoughtsIt;
      default: return thoughtsRu;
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
