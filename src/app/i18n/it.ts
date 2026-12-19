import { HomeTranslations, NavTranslations, AboutTranslations, ThoughtsTranslations } from './types';

export const homeIt: HomeTranslations = {
  name: 'Maksim Gordeev',
  role: 'Sviluppatore FullStack',
  badge: 'Aperto a nuove opportunità',
};

export const navIt: NavTranslations = {
  home: 'Home',
  projects: 'Progetti',
  articles: 'Articoli',
  thoughts: 'Riflessioni',
  chat: 'Contatti',
  about: 'Chi sono',
};

export const aboutIt: AboutTranslations = {
  name: 'Maksim Gordeev',
  title: 'Chi sono',
  role: 'Sviluppatore Fullstack C#/.NET',
  summary: 'Sviluppatore fullstack con oltre 7 anni di esperienza commerciale in C#/.NET. Specializzazione — settore finanziario: sistemi di clearing della Borsa di Mosca, credito e factoring (Sovcombank), piattaforme di investimento (Raiffeisen). Progettazione e sviluppo di architetture microservizi.',
  experienceTitle: 'Esperienza',
  skillsTitle: 'Competenze',
  projectsTitle: 'Progetti personali',
  educationTitle: 'Formazione',
  contactTitle: 'Contatti',
  experience: [
    {
      company: 'ENES TECHNOLOGIES (ITFB)',
      period: 'Nov 2025 — Presente',
      role: 'Sviluppatore C#/.NET',
      points: [
        'Progetto Borsa di Mosca (MOEX): sistemi di clearing, gestione del rischio finanziario',
        'Sviluppo e manutenzione di sistemi per credit default swap e operazioni obbligazionarie',
        'Migrazione di sistemi legacy allo stack .NET moderno',
        'Elasticsearch per l\'analisi, PostgreSQL per dati relazionali',
        'CI/CD tramite GitLab, lavoro con Helm, ArgoCD, Kubernetes',
      ],
    },
    {
      company: 'INSIRES',
      period: 'Set 2025 — Nov 2025',
      role: 'Specialista, dipartimento sviluppo software',
      points: [
        'Sviluppo di terminali di controllo accesso per il progetto Sibur',
        'Applicazioni desktop per attrezzature industriali',
        'Frontend: React, Backend: .NET, WCF',
      ],
    },
    {
      company: 'Sovcombank Technologies',
      period: 'Dic 2023 — Giu 2025',
      role: 'Sviluppatore C# Senior',
      points: [
        'Sviluppo e manutenzione di sistemi di credito e factoring',
        'Moduli backend: C#, ASP.NET Core, REST API, documentazione Swagger',
        'Integrazione di microservizi tramite RabbitMQ, logging e monitoraggio (SEQ)',
        'Frontend: Angular, TypeScript, Node.js; PostgreSQL',
      ],
    },
    {
      company: 'Deeplay',
      period: 'Mag 2022 — Dic 2023',
      role: 'Senior C# Developer',
      points: [
        'Sviluppo di robot animatore per giochi di carte intelligenti',
        'Architettura di applicazione cross-platform (Xamarin, Android)',
        'Deployment e gestione di microservizi in Kubernetes',
      ],
    },
    {
      company: 'Artezio',
      period: 'Apr 2021 — Mag 2022',
      role: 'Programmatore C# Senior',
      points: [
        'Raiffeisen Bank — piattaforma di portafogli di investimento (ASP.NET, MS SQL)',
        'Artezio Sport — piattaforma di orienteering (ASP.NET Core, Azure Table Storage)',
        'B2W — logistica: calcolo tempi e costi del personale e delle attrezzature (Xamarin Forms, Kendo UI)',
        'ART-ENGClasses — piattaforma di e-learning (React, Redux)',
      ],
    },
  ],
  skills: [
    { label: 'Backend', items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'WCF', 'Entity Framework', 'Microservices', 'REST API'] },
    { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Redux', 'jQuery', 'HTML5', 'Bootstrap', 'WPF', 'PRISM'] },
    { label: 'Data & DB', items: ['PostgreSQL', 'MS SQL', 'Elasticsearch', 'CosmosDB', 'Azure'] },
    { label: 'DevOps', items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'GitLab CI/CD', 'Jenkins', 'Ubuntu', 'Linux'] },
    { label: 'ML / CV', items: ['Python', 'OpenCV', 'EmguCV', 'GStreamer', 'Machine Learning', 'Ollama', 'Agenti LLM'] },
  ],
  projects: [
    { title: 'Analisi dei Quotazioni', desc: 'Progettazione di un sistema per l\'analisi delle quotazioni di mercati azionari e valutarli.' },
    { title: 'Agenti IA', desc: 'Lavoro con agenti IA, deployment di modelli su ollama e llama.' },
    { title: 'CLR Internals', desc: 'Studio delle architetture dei sistemi operativi e della specifica CLI (ECMA-335) per una profonda comprensione del CLR.' },
  ],
  education: {
    school: 'Università Tecnica Statale Gagarin (SGTU)',
    faculty: 'Istituto di Informatica e IT, Sicurezza Informatica dei Sistemi Automatizzati',
    year: '2019',
  },
  contact: {
    email: 'maksim.gordeew2012@yandex.ru',
    telegram: '@GordeevMaxim',
    telegramUrl: 'https://t.me/GordeevMaxim',
    hh: 'https://saratov.hh.ru/resume/dac08987ff0f164c250039ed1f434370366738?hhtmFrom=profile',
    github: 'https://github.com/Doctor-Wh0',
    phone: '+7 (908) 552-71-05',
  },
};

export const thoughtsIt: ThoughtsTranslations = {
  title: 'Riflessioni',
  hint: 'Muovi, scorri e clicca',
};
