import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about">
      <header class="about-header">
        <h1>Максим Гордеев</h1>
        <div class="role">{{ a().role }}</div>
        <p class="summary">{{ a().summary }}</p>
      </header>

      <section class="about-section">
        <h2 class="section-title">{{ a().experienceTitle }}</h2>
        <div class="timeline">
          @for (job of experience; track job.company) {
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-body">
                <div class="job-head">
                  <span class="job-company">{{ job.company }}</span>
                  <span class="job-period">{{ job.period }}</span>
                </div>
                <div class="job-role">{{ job.role }}</div>
                <ul class="job-points">
                  @for (p of job.points; track $index) {
                    <li>{{ p }}</li>
                  }
                </ul>
              </div>
            </div>
          }
        </div>
      </section>

      <section class="about-section">
        <h2 class="section-title">{{ a().skillsTitle }}</h2>
        <div class="skills">
          @for (group of skills; track group.label) {
            <div class="skill-row">
              <div class="skill-label">{{ group.label }}</div>
              <div class="skill-tags">
                @for (s of group.items; track s) {
                  <span class="tag">{{ s }}</span>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <section class="about-section">
        <h2 class="section-title">{{ a().projectsTitle }}</h2>
        <div class="project-grid">
          @for (p of projects; track p.title) {
            <div class="project-card">
              <div class="project-title">{{ p.title }}</div>
              <div class="project-desc">{{ p.desc }}</div>
            </div>
          }
        </div>
      </section>

      <footer class="about-footer">
        <div class="footer-block">
          <h2 class="section-title">{{ a().educationTitle }}</h2>
          <div class="edu-school">{{ education.school }}</div>
          <div class="edu-faculty">{{ education.faculty }}</div>
          <div class="edu-year">{{ education.year }}</div>
        </div>
        <div class="footer-block">
          <h2 class="section-title">{{ a().contactTitle }}</h2>
          <a class="contact-link" href="mailto:{{ contact.email }}">{{ contact.email }}</a>
          <a class="contact-link" href="{{ contact.telegramUrl }}" target="_blank" rel="noopener">{{ contact.telegram }}</a>
          <a class="contact-link" href="{{ contact.hh }}" target="_blank" rel="noopener">hh.ru</a>
          <a class="contact-link" href="{{ contact.github }}" target="_blank" rel="noopener">GitHub</a>
          <div class="contact-phone">{{ contact.phone }}</div>
        </div>
      </footer>
    </div>
  `,
  styles: `
    .about {
      max-width: 800px;
      margin: 0 auto;
      padding: calc(8vh + 40px) 24px 64px;
      color: #1a1a1a;
      font-family: 'Poppins', sans-serif;
      font-size: 15px;
      line-height: 1.6;
    }
    .about-header h1 {
      font-family: 'Baloo Thambi 2', cursive;
      font-size: 2.6rem;
      margin: 0 0 6px;
      line-height: 1.15;
    }
    .role {
      color: #2563eb;
      font-weight: 600;
      margin-bottom: 14px;
    }
    .summary {
      color: #6b6b6b;
      margin: 0 0 8px;
    }
    .about-section {
      margin-top: 48px;
    }
    .section-title {
      font-family: 'Baloo Thambi 2', cursive;
      font-size: 1.5rem;
      margin: 0 0 20px;
    }
    .timeline {
      border-left: 2px solid #e0e0e0;
      margin-left: 6px;
      padding-left: 26px;
    }
    .timeline-item {
      position: relative;
      padding-bottom: 28px;
    }
    .timeline-item:last-child {
      padding-bottom: 0;
    }
    .timeline-dot {
      position: absolute;
      left: -32px;
      top: 4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #2563eb;
      box-shadow: 0 0 0 3px #fafafa;
    }
    .job-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 8px;
    }
    .job-company {
      font-weight: 600;
    }
    .job-period {
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      font-size: 12px;
      color: #6b6b6b;
    }
    .job-role {
      color: #2563eb;
      font-weight: 500;
      margin-bottom: 6px;
    }
    .job-points {
      margin: 0;
      padding-left: 18px;
      color: #444;
    }
    .job-points li {
      margin-bottom: 3px;
    }
    .skills {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .skill-row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }
    .skill-label {
      flex: 0 0 110px;
      font-weight: 600;
      padding-top: 3px;
    }
    .skill-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tag {
      background: #f0f0f0;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      padding: 3px 10px;
      font-size: 13px;
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
    }
    .project-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }
    .project-card {
      background: #f0f0f0;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 16px;
    }
    .project-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .project-desc {
      color: #6b6b6b;
      font-size: 13px;
    }
    .about-footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      margin-top: 48px;
    }
    .edu-school {
      font-weight: 600;
    }
    .edu-faculty,
    .edu-year {
      color: #6b6b6b;
      font-size: 13px;
    }
    .contact-link {
      display: block;
      color: #2563eb;
      text-decoration: none;
      margin-bottom: 4px;
    }
    .contact-link:hover {
      text-decoration: underline;
    }
    .contact-phone {
      color: #6b6b6b;
      font-size: 13px;
    }
    @media (max-width: 660px) {
      .about-header h1 {
        font-size: 2rem;
      }
      .skill-row {
        flex-direction: column;
        gap: 6px;
      }
      .skill-label {
        padding-top: 0;
      }
      .project-grid,
      .about-footer {
        grid-template-columns: 1fr;
      }
      .timeline {
        padding-left: 20px;
      }
      .timeline-dot {
        left: -26px;
      }
    }
  `,
})
export class AboutComponent {
  get a() {
    return this.langService.about;
  }

  experience = [
    {
      company: 'ЭНЭС ТЕХНОЛОДЖИС (ITFB)',
      period: 'нояб. 2025 — наст. время',
      role: 'C#/.NET-разработчик',
      points: [
        'Проект Московской биржи (MOEX): клиринговые системы, управление финансовыми рисками',
        'Разработка и поддержка систем кредитных дефолтных свопов и облигационных операций',
        'Миграция легаси-систем на актуальный стек .NET',
        'Elasticsearch для аналитики, PostgreSQL для реляционных данных',
        'CI/CD через GitLab, работа с Helm, ArgoCD, Kubernetes',
      ],
    },
    {
      company: 'ИНСАЙРЕС',
      period: 'сен. 2025 — нояб. 2025',
      role: 'Специалист, отдел разработки ПО',
      points: [
        'Разработка пропускных терминалов для проекта «Сибур»',
        'Десктопные приложения для промышленного оборудования',
        'Frontend: React, Backend: .NET, WCF',
      ],
    },
    {
      company: 'Совкомбанк Технологии',
      period: 'дек. 2023 — июнь 2025',
      role: 'Ведущий C#-разработчик',
      points: [
        'Разработка и поддержка системы кредитования и факторинга',
        'Backend-модули: C#, ASP.NET Core, REST API, документация Swagger',
        'Интеграция микросервисов через RabbitMQ, логирование и мониторинг (SEQ)',
        'Frontend: Angular, TypeScript, Node.js; PostgreSQL',
      ],
    },
    {
      company: 'Deeplay',
      period: 'май 2022 — дек. 2023',
      role: 'Senior C# Developer',
      points: [
        'Разработка роботов-аниматоров для интеллектуальных карточных игр',
        'Архитектура кроссплатформенного приложения (Xamarin, Android)',
        'Развёртывание и эксплуатация микросервисов в Kubernetes',
      ],
    },
    {
      company: 'Artezio',
      period: 'апр. 2021 — май 2022',
      role: 'Старший программист C#',
      points: [
        'Raiffeisen Bank — платформа инвестиционных портфелей (ASP.NET, MS SQL)',
        'Artezio Sport — платформа спортивного ориентирования (ASP.NET Core, Azure Table Storage)',
        'B2W — логистика: расчёт времени и затрат на работу сотрудников и техники (Xamarin Forms, Kendo UI)',
        'ART-ENGClasses — платформа онлайн-обучения (React, Redux)',
      ],
    },
  ];

  skills = [
    { label: 'Backend', items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'WCF', 'Entity Framework', 'Microservices', 'REST API'] },
    { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Redux', 'jQuery', 'HTML5', 'Bootstrap', 'WPF', 'PRISM'] },
    { label: 'Data & DB', items: ['PostgreSQL', 'MS SQL', 'Elasticsearch', 'CosmosDB', 'Azure'] },
    { label: 'DevOps', items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'GitLab CI/CD', 'Jenkins', 'Ubuntu', 'Linux'] },
    { label: 'ML / CV', items: ['Python', 'OpenCV', 'EmguCV', 'GStreamer', 'Machine Learning', 'Ollama', 'LLM-агенты'] },
  ];

  projects = [
    {
      title: 'Анализ котировок',
      desc: 'Проектирование системы анализа котировок на рынках ценных бумаг и валют.',
    },
    {
      title: 'ИИ-агенты',
      desc: 'Работа с ИИ-агентами, развёртывание моделей на ollama и llama.',
    },
    {
      title: 'CLR Internals',
      desc: 'Изучение архитектур операционных систем и спецификации CLI (ECMA-335) для глубокого понимания работы CLR.',
    },
  ];

  education = {
    school: 'СГТУ им. Ю.А. Гагарина',
    faculty: 'ИнПИТ, информационная безопасность автоматизированных систем',
    year: '2019',
  };

  contact = {
    email: 'maksim.gordeew2012@yandex.ru',
    telegram: '@GordeevMaxim',
    telegramUrl: 'https://t.me/GordeevMaxim',
    hh: 'https://saratov.hh.ru/resume/dac08987ff0f164c250039ed1f434370366738?hhtmFrom=profile',
    github: 'https://github.com/Doctor-Wh0',
    phone: '+7 (908) 552-71-05',
  };

  constructor(public langService: LanguageService) {}
}
