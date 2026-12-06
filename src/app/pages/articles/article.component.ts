import { Component, computed, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { getArticle, localized } from '../../articles';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [RouterLink, MarkdownComponent],
  template: `
    @if (article()) {
      <div class="article-page">
        <a routerLink="/articles" class="back-link">← {{ backLabel() }}</a>
        <header class="article-header">
          <h1>{{ title() }}</h1>
          <div class="article-meta">
            <time>{{ formattedDate() }}</time>
            @if (article()!.tags.length) {
              <div class="tags">
                @for (tag of article()!.tags; track tag) {
                  <span class="tag">{{ tag }}</span>
                }
              </div>
            }
          </div>
        </header>
        <div class="article-content" markdown [data]="content()"></div>
      </div>
    } @else {
      <div class="article-not-found">
        <h1>{{ notFoundLabel() }}</h1>
        <a routerLink="/articles">← {{ backLabel() }}</a>
      </div>
    }
  `,
  styles: `
    .article-page {
      max-width: 780px;
      margin: 0 auto;
      padding: 3rem 1.5rem;
    }
    .back-link {
      display: inline-block;
      margin-bottom: 1.5rem;
      color: #2563eb;
      text-decoration: none;
      font-size: 0.95rem;
    }
    .back-link:hover {
      text-decoration: underline;
    }
    .article-header {
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #e0e0e0;
    }
    .article-header h1 {
      font-size: 2rem;
      line-height: 1.3;
      margin: 0 0 1rem;
      color: #1a1a1a;
    }
    .article-meta {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .article-meta time {
      font-size: 0.9rem;
      color: #6b6b6b;
    }
    .tags {
      display: flex;
      gap: 0.4rem;
      flex-wrap: wrap;
    }
    .tag {
      font-size: 0.75rem;
      padding: 0.2rem 0.5rem;
      background: #e8e8e8;
      border-radius: 3px;
      color: #555;
    }
    .article-content {
      font-size: 1rem;
      line-height: 1.7;
      color: #1a1a1a;
    }
    .article-content h2 {
      font-size: 1.5rem;
      margin-top: 2.5rem;
      margin-bottom: 1rem;
      color: #1a1a1a;
    }
    .article-content h3 {
      font-size: 1.2rem;
      margin-top: 2rem;
      margin-bottom: 0.75rem;
    }
    .article-content p {
      margin-bottom: 1rem;
    }
    .article-content ul,
    .article-content ol {
      padding-left: 1.5rem;
      margin-bottom: 1rem;
    }
    .article-content li {
      margin-bottom: 0.4rem;
    }
    .article-content pre {
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 1rem 1.25rem;
      border-radius: 6px;
      overflow-x: auto;
      font-size: 0.9rem;
      line-height: 1.5;
      margin: 1rem 0;
    }
    .article-content code {
      font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
    }
    .article-content p code,
    .article-content li code {
      background: #f0f0f0;
      padding: 0.15rem 0.4rem;
      border-radius: 3px;
      font-size: 0.9em;
      color: #c7254e;
    }
    .article-content table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
      font-size: 0.95rem;
    }
    .article-content th,
    .article-content td {
      padding: 0.6rem 0.8rem;
      border: 1px solid #e0e0e0;
      text-align: left;
    }
    .article-content th {
      background: #f5f5f5;
      font-weight: 600;
    }
    .article-content blockquote {
      border-left: 3px solid #2563eb;
      padding: 0.5rem 1rem;
      margin: 1rem 0;
      background: #f8f9fa;
      color: #555;
    }
    .article-content a {
      color: #2563eb;
    }
    .article-content input[type="checkbox"] {
      margin-right: 0.5rem;
    }
    .article-not-found {
      text-align: center;
      padding: 5rem 1rem;
      color: #6b6b6b;
    }
    .article-not-found a {
      display: inline-block;
      margin-top: 1rem;
      color: #2563eb;
    }
  `,
})
export class ArticleComponent implements OnInit {
  article = signal<ReturnType<typeof getArticle>>(undefined);

  title = computed(() => {
    const a = this.article();
    if (!a) return '';
    return localized(a.title, this.langService.currentLang());
  });

  content = computed(() => {
    const a = this.article();
    if (!a) return '';
    return localized(a.content, this.langService.currentLang());
  });

  formattedDate = computed(() => {
    const a = this.article();
    if (!a) return '';
    const lang = this.langService.currentLang();
    const locale = lang === 'en' ? 'en-US' : lang === 'it' ? 'it-IT' : 'ru-RU';
    return new Date(a.date).toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  });

  backLabel = computed(() => {
    const lang = this.langService.currentLang();
    const labels: Record<string, string> = { ru: 'Все статьи', en: 'All articles', it: 'Tutti gli articoli' };
    return labels[lang] ?? labels['ru'];
  });

  notFoundLabel = computed(() => {
    const lang = this.langService.currentLang();
    const labels: Record<string, string> = { ru: 'Статья не найдена', en: 'Article not found', it: 'Articolo non trovato' };
    return labels[lang] ?? labels['ru'];
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public langService: LanguageService,
  ) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
    this.article.set(getArticle(slug));
    if (!this.article()) {
      this.router.navigate(['/articles']);
    }
  }
}
