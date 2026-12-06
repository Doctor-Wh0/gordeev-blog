import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { articles, localized } from '../../articles';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="articles-page">
      <h1 class="page-title">{{ pageTitle() }}</h1>
      <div class="articles-list">
        @for (article of articles; track article.slug) {
          <a class="article-card" [routerLink]="['/articles', article.slug]">
            <div class="article-meta">
              <time>{{ formatDate(article.date) }}</time>
              @if (article.tags.length) {
                <div class="tags">
                  @for (tag of article.tags; track tag) {
                    <span class="tag">{{ tag }}</span>
                  }
                </div>
              }
            </div>
            <h2 class="article-title">{{ getLocalized(article.title) }}</h2>
            <p class="article-excerpt">{{ getLocalized(article.excerpt) }}</p>
            <span class="read-more">{{ readMoreLabel() }}</span>
          </a>
        }
      </div>
    </div>
  `,
  styles: `
    .articles-page {
      max-width: 800px;
      margin: 0 auto;
      padding: 3rem 1.5rem;
    }
    .page-title {
      font-size: 2.2rem;
      margin-bottom: 2rem;
      color: #1a1a1a;
    }
    .articles-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .article-card {
      display: block;
      padding: 1.5rem;
      background: #f0f0f0;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      text-decoration: none;
      color: inherit;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .article-card:hover {
      border-color: #2563eb;
      box-shadow: 0 2px 12px rgba(37, 99, 235, 0.08);
    }
    .article-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .article-meta time {
      font-size: 0.85rem;
      color: #6b6b6b;
    }
    .tags {
      display: flex;
      gap: 0.4rem;
    }
    .tag {
      font-size: 0.75rem;
      padding: 0.2rem 0.5rem;
      background: #e8e8e8;
      border-radius: 3px;
      color: #555;
    }
    .article-title {
      font-size: 1.3rem;
      margin: 0 0 0.5rem;
      color: #1a1a1a;
    }
    .article-excerpt {
      font-size: 0.95rem;
      color: #6b6b6b;
      line-height: 1.5;
      margin: 0 0 0.75rem;
    }
    .read-more {
      font-size: 0.9rem;
      color: #2563eb;
    }
  `,
})
export class ArticlesComponent {
  articles = articles;

  pageTitle = computed(() => {
    const lang = this.langService.currentLang();
    const labels: Record<string, string> = { ru: 'Статьи', en: 'Articles', it: 'Articoli' };
    return labels[lang] ?? labels['ru'];
  });

  readMoreLabel = computed(() => {
    const lang = this.langService.currentLang();
    const labels: Record<string, string> = { ru: 'Читать →', en: 'Read →', it: 'Leggi →' };
    return labels[lang] ?? labels['ru'];
  });

  constructor(public langService: LanguageService) {}

  getLocalized(text: { ru: string; en: string; it?: string }): string {
    return localized(text, this.langService.currentLang());
  }

  formatDate(dateStr: string): string {
    const lang = this.langService.currentLang();
    const locale = lang === 'en' ? 'en-US' : lang === 'it' ? 'it-IT' : 'ru-RU';
    return new Date(dateStr).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
