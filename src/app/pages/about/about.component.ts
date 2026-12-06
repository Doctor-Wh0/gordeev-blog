import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about">
      <header class="about-header">
        <h1>{{ a.name }}</h1>
        <div class="role">{{ a.role }}</div>
        <p class="summary">{{ a.summary }}</p>
      </header>

      <section class="about-section">
        <h2 class="section-title">{{ a.experienceTitle }}</h2>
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
        <h2 class="section-title">{{ a.skillsTitle }}</h2>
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
        <h2 class="section-title">{{ a.projectsTitle }}</h2>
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
          <h2 class="section-title">{{ a.educationTitle }}</h2>
          <div class="edu-school">{{ education.school }}</div>
          <div class="edu-faculty">{{ education.faculty }}</div>
          <div class="edu-year">{{ education.year }}</div>
        </div>
        <div class="footer-block">
          <h2 class="section-title">{{ a.contactTitle }}</h2>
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
    return this.langService.about();
  }

  get experience() {
    return this.langService.about().experience;
  }

  get skills() {
    return this.langService.about().skills;
  }

  get projects() {
    return this.langService.about().projects;
  }

  get education() {
    return this.langService.about().education;
  }

  get contact() {
    return this.langService.about().contact;
  }

  constructor(public langService: LanguageService) {}
}
