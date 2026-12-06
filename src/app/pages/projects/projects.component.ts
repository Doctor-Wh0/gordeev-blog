import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <div class="projects">
      <header class="projects-header">
        <h1>Проекты</h1>
        <p class="subtitle">Домашние и пет-проекты</p>
      </header>

      <article class="project-card">
        <div class="project-top">
          <h2 class="project-title">Автоматизированная система инвестиционного анализа</h2>
          <span class="status-badge">Рабочая система</span>
        </div>

        <p class="project-desc">
          Система автоматического анализа акций на Московской бирже и глобальных рынках.
          Собирает цены и фундаментальные данные, рассчитывает технические и фундаментальные
          индикаторы, генерирует торговые сигналы (BUY/SELL/HOLD) на горизонтах
          24ч / 1нед / 1мес. Включает backtesting, alerting и оптимизацию весов.
        </p>

        <div class="tech-tags">
          @for (tag of techStack; track tag) {
            <span class="tag">{{ tag }}</span>
          }
        </div>

        <h3 class="section-title">Архитектура</h3>
        <div class="diagram">
          @for (block of diagram; track block.title; let last = $last) {
            <div class="diagram-box">
              <div class="box-head">{{ block.title }}</div>
              <ul class="box-list">
                @for (item of block.items; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
            @if (!last) {
              <div class="arrow" aria-hidden="true"></div>
            }
          }
        </div>

        <h3 class="section-title">Детали</h3>
        <div class="details">
          @for (row of details; track row.label) {
            <div class="detail-row">
              <div class="detail-label">{{ row.label }}</div>
              <div class="detail-value">{{ row.value }}</div>
            </div>
          }
        </div>
      </article>
    </div>
  `,
  styles: `
    .projects {
      min-height: 100vh;
      max-width: 800px;
      margin: 0 auto;
      padding: calc(8vh + 40px) 24px 64px;
      background: #fafafa;
      color: #1a1a1a;
      font-family: 'Poppins', sans-serif;
      font-size: 15px;
      line-height: 1.6;
    }
    .projects-header h1 {
      font-family: 'Baloo Thambi 2', cursive;
      font-size: 2.6rem;
      margin: 0 0 6px;
      line-height: 1.15;
    }
    .subtitle {
      color: #6b6b6b;
      margin: 0 0 36px;
    }
    .project-card {
      background: #f0f0f0;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
      padding: 24px;
    }
    .project-top {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }
    .project-title {
      font-family: 'Baloo Thambi 2', cursive;
      font-size: 1.5rem;
      margin: 0;
      line-height: 1.25;
    }
    .status-badge {
      flex-shrink: 0;
      background: #e7f6ec;
      border: 1px solid #b5dfc4;
      color: #1a7f37;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.3px;
      padding: 4px 12px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .project-desc {
      color: #444;
      margin: 14px 0 16px;
    }
    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 28px;
    }
    .tag {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 999px;
      padding: 3px 12px;
      font-size: 12px;
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      color: #1a1a1a;
    }
    .section-title {
      font-family: 'Baloo Thambi 2', cursive;
      font-size: 1.15rem;
      margin: 0 0 14px;
    }
    .diagram {
      display: flex;
      align-items: stretch;
      margin-bottom: 28px;
    }
    .diagram-box {
      flex: 1 1 0;
      min-width: 0;
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      padding: 12px 14px;
    }
    .box-head {
      display: flex;
      align-items: center;
      gap: 7px;
      color: #2563eb;
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 8px;
      white-space: nowrap;
    }
    .box-head::before {
      content: '';
      flex-shrink: 0;
      width: 8px;
      height: 8px;
      border-radius: 2px;
      background: #2563eb;
    }
    .box-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .box-list li {
      position: relative;
      padding-left: 12px;
      font-size: 12.5px;
      color: #6b6b6b;
      line-height: 1.45;
    }
    .box-list li::before {
      content: '·';
      position: absolute;
      left: 2px;
      color: #2563eb;
    }
    .arrow {
      position: relative;
      flex: 0 0 26px;
      align-self: center;
    }
    .arrow::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 8px;
      height: 2px;
      transform: translateY(-50%);
      background: #2563eb;
    }
    .arrow::after {
      content: '';
      position: absolute;
      top: 50%;
      right: 0;
      transform: translateY(-50%);
      width: 0;
      height: 0;
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
      border-left: 8px solid #2563eb;
    }
    .details {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .detail-row {
      display: flex;
      gap: 12px;
      align-items: baseline;
    }
    .detail-label {
      flex: 0 0 110px;
      font-weight: 600;
    }
    .detail-value {
      flex: 1;
      color: #444;
    }
    @media (max-width: 660px) {
      .projects-header h1 {
        font-size: 2rem;
      }
      .project-card {
        padding: 18px;
      }
      .diagram {
        flex-direction: column;
      }
      .arrow {
        flex: 0 0 24px;
        align-self: center;
      }
      .arrow::before {
        top: 0;
        bottom: 8px;
        left: 50%;
        right: auto;
        width: 2px;
        height: auto;
        transform: translateX(-50%);
      }
      .arrow::after {
        top: auto;
        bottom: 0;
        left: 50%;
        right: auto;
        transform: translateX(-50%);
        border-top: 8px solid #2563eb;
        border-bottom: none;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
      }
      .detail-row {
        flex-direction: column;
        gap: 2px;
      }
      .detail-label {
        flex: none;
      }
    }
  `,
})
export class ProjectsComponent {
  techStack = [
    'Python 3.11',
    'FastAPI',
    'React 18',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Pandas',
    'APScheduler',
    'TradingView Charts',
  ];

  diagram = [
    { title: 'Данные', items: ['MOEX API', 'Finnhub', 'Yahoo Finance'] },
    { title: 'Обработка', items: ['Индикаторы', 'Скоринг', 'Планировщик'] },
    { title: 'Сигналы', items: ['BUY/SELL/HOLD', 'Алерты', 'Backtesting'] },
    { title: 'Дашборд', items: ['React', 'Графики', 'Heatmap'] },
  ];

  details = [
    { label: 'Объекты', value: '12 объектов: 10 акций + 2 индекса (IMOEX, SMIS)' },
    { label: 'Горизонты', value: '24ч / 1 нед / 1 мес' },
    { label: 'Backtesting', value: 'Метрики PnL, Sharpe, Drawdown' },
    { label: 'Alert engine', value: 'RSI extremes, MA crossovers, dividend events' },
  ];
}
