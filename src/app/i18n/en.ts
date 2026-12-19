import { HomeTranslations, NavTranslations, AboutTranslations, ThoughtsTranslations } from './types';

export const homeEn: HomeTranslations = {
  name: 'Maksim Gordeev',
  role: 'FullStack Developer',
  badge: 'Open to opportunities',
};

export const navEn: NavTranslations = {
  home: 'Home',
  projects: 'Projects',
  articles: 'Articles',
  thoughts: 'Thoughts',
  chat: 'Chat',
  about: 'About',
};

export const aboutEn: AboutTranslations = {
  name: 'Maksim Gordeev',
  title: 'About Me',
  role: 'Fullstack C#/.NET Developer',
  summary: 'Fullstack developer with 7+ years of commercial C#/.NET experience. Specialization — financial sector: Moscow Exchange clearing systems, lending & factoring (Sovcombank), investment platforms (Raiffeisen). Design and development of microservice architectures.',
  experienceTitle: 'Experience',
  skillsTitle: 'Skills',
  projectsTitle: 'Side Projects',
  educationTitle: 'Education',
  contactTitle: 'Contact',
  experience: [
    {
      company: 'ENES TECHNOLOGIES (ITFB)',
      period: 'Nov 2025 — Present',
      role: 'C#/.NET Developer',
      points: [
        'Moscow Exchange (MOEX) project: clearing systems, financial risk management',
        'Development and maintenance of credit default swap and bond operations systems',
        'Legacy system migration to modern .NET stack',
        'Elasticsearch for analytics, PostgreSQL for relational data',
        'CI/CD via GitLab, working with Helm, ArgoCD, Kubernetes',
      ],
    },
    {
      company: 'INSIRES',
      period: 'Sep 2025 — Nov 2025',
      role: 'Software Development Specialist',
      points: [
        'Development of access control terminals for the Sibur project',
        'Desktop applications for industrial equipment',
        'Frontend: React, Backend: .NET, WCF',
      ],
    },
    {
      company: 'Sovcombank Technologies',
      period: 'Dec 2023 — Jun 2025',
      role: 'Lead C# Developer',
      points: [
        'Development and maintenance of lending and factoring systems',
        'Backend modules: C#, ASP.NET Core, REST API, Swagger documentation',
        'Microservice integration via RabbitMQ, logging and monitoring (SEQ)',
        'Frontend: Angular, TypeScript, Node.js; PostgreSQL',
      ],
    },
    {
      company: 'Deeplay',
      period: 'May 2022 — Dec 2023',
      role: 'Senior C# Developer',
      points: [
        'Development of animator robots for intelligent card games',
        'Cross-platform application architecture (Xamarin, Android)',
        'Deployment and operations of microservices in Kubernetes',
      ],
    },
    {
      company: 'Artezio',
      period: 'Apr 2021 — May 2022',
      role: 'Senior C# Programmer',
      points: [
        'Raiffeisen Bank — investment portfolio platform (ASP.NET, MS SQL)',
        'Artezio Sport — orienteering platform (ASP.NET Core, Azure Table Storage)',
        'B2W — logistics: workforce and equipment time & cost calculation (Xamarin Forms, Kendo UI)',
        'ART-ENGClasses — online learning platform (React, Redux)',
      ],
    },
  ],
  skills: [
    { label: 'Backend', items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'WCF', 'Entity Framework', 'Microservices', 'REST API'] },
    { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Redux', 'jQuery', 'HTML5', 'Bootstrap', 'WPF', 'PRISM'] },
    { label: 'Data & DB', items: ['PostgreSQL', 'MS SQL', 'Elasticsearch', 'CosmosDB', 'Azure'] },
    { label: 'DevOps', items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'GitLab CI/CD', 'Jenkins', 'Ubuntu', 'Linux'] },
    { label: 'ML / CV', items: ['Python', 'OpenCV', 'EmguCV', 'GStreamer', 'Machine Learning', 'Ollama', 'LLM Agents'] },
  ],
  projects: [
    { title: 'Market Quotes Analysis', desc: 'Designing a system for analyzing stock and currency market quotes.' },
    { title: 'AI Agents', desc: 'Working with AI agents, deploying models on ollama and llama.' },
    { title: 'CLR Internals', desc: 'Studying OS architectures and CLI specification (ECMA-335) for deep understanding of CLR internals.' },
  ],
  education: {
    school: 'Gagarin State Technical University (SGTU)',
    faculty: 'Institute of Informatics & IT, Information Security of Automated Systems',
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

export const thoughtsEn: ThoughtsTranslations = {
  title: 'Thoughts',
  hint: 'Move, scroll and click',
};
