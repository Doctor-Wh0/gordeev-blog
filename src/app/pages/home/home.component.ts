import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="hero-name">{{ home().name }}</h1>
        <p class="hero-role">{{ home().role }}</p>
        <p class="hero-badge">{{ home().badge }}</p>
        <div class="hero-socials">
          <a href="mailto:maksim.gordeew2012@yandex.com" class="social-btn" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          </a>
          <a href="https://www.instagram.com/maxxim_gordeev/" target="_blank" rel="noopener" class="social-btn" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 1A4.6 4.6 0 0 0 3 7.6v8.8C3 19.38 4.62 21 7.6 21h8.8a4.6 4.6 0 0 0 4.6-4.6V7.6C21 4.62 19.38 3 16.4 3H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
          </a>
          <a href="https://vk.ru/stoico_lucius" target="_blank" rel="noopener" class="social-btn" aria-label="VK">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12.7 18.4c-5.8 0-9.1-4-9.2-10.7h2.9c.1 4.9 2.3 6.9 4 7.3V7.7h2.7v4.1c1.7-.2 3.4-2.1 4-4.1h2.7c-.5 2.5-2.2 4.4-3.4 5.2 1.2.6 3.1 2.3 3.9 5.5h-3c-.6-2-2.1-3.5-4.2-3.7v3.7h-.4z"/></svg>
          </a>
          <a href="https://github.com/Doctor-Wh0" target="_blank" rel="noopener" class="social-btn" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33s1.7.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
          </a>
        </div>
      </div>
    </section>

    <section class="interests">
      <div class="interests-grid">
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/fullstack.png" alt="Full Stack"></div>
          <span class="interest-label">Full Stack</span>
        </a>
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/vision.png" alt="Vision"></div>
          <span class="interest-label">Computer Vision</span>
        </a>
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/c.png" alt="C#"></div>
          <span class="interest-label">C# / .NET</span>
        </a>
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/nets.png" alt="Networks"></div>
          <span class="interest-label">Computer Networks</span>
        </a>
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/isc.png" alt="Cybersecurity"></div>
          <span class="interest-label">Information Security</span>
        </a>
        <a href="#" class="interest-card">
          <div class="interest-icon"><img src="assets/img/literature.png" alt="Literature"></div>
          <span class="interest-label">Literature</span>
        </a>
      </div>
    </section>
  `,
  styles: [
    `
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: url('../../../assets/img/1.jpg') center/cover no-repeat;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
    }

    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      color: #fff;
    }

    .hero-name {
      font-size: 2.8rem;
      font-weight: 700;
      margin: 0 0 0.4rem;
      letter-spacing: 0.02em;
    }

    .hero-role {
      font-size: 1.3rem;
      opacity: 0.85;
      margin: 0 0 0.8rem;
    }

    .hero-badge {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 500;
      letter-spacing: 0.04em;
      padding: 0.35rem 0.9rem;
      border-radius: 999px;
      background: rgba(37, 99, 235, 0.25);
      border: 1px solid rgba(37, 99, 235, 0.5);
      color: #fff;
      margin: 0 0 1.8rem;
    }

    .hero-socials {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .social-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
      transition: background 0.25s;
    }

    .social-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .interests {
      padding: 4rem 1.5rem;
      max-width: 960px;
      margin: 0 auto;
    }

    .interests-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .interest-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.8rem;
      padding: 1.5rem 1rem;
      background: #f0f0f0;
      border-radius: 12px;
      text-decoration: none;
      color: #1a1a1a;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .interest-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    }

    .interest-icon img {
      width: 64px;
      height: 64px;
      object-fit: contain;
    }

    .interest-label {
      font-size: 0.95rem;
      font-weight: 500;
      text-align: center;
    }

    @media (max-width: 700px) {
      .hero-name { font-size: 2rem; }
      .interests-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 420px) {
      .interests-grid { grid-template-columns: 1fr; }
    }
    `,
  ],
})
export class HomeComponent {
  home = inject(LanguageService).home;
}
