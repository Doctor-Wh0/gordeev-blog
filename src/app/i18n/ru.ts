import { HomeTranslations, NavTranslations, AboutTranslations, ThoughtsTranslations } from './types';

export const homeRu: HomeTranslations = {
  name: 'Гордеев Максим',
  role: 'FullStack developer',
  badge: 'Открыт к предложениям',
};

export const navRu: NavTranslations = {
  home: 'Домашняя',
  projects: 'Проекты',
  articles: 'Статьи',
  thoughts: 'Мысли',
  chat: 'Общение',
  about: 'Обо мне',
};

export const aboutRu: AboutTranslations = {
  name: 'Максим Гордеев',
  title: 'Обо мне',
  role: 'Fullstack C#/.NET-разработчик',
  summary: 'Fullstack-разработчик с 7+ годами коммерческого опыта в C#/.NET. Специализация — финансовый сектор: клиринговые системы Московской биржи, кредитование и факторинг (Совкомбанк), инвестиционные платформы (Raiffeisen). Проектирование и разработка микросервисных архитектур.',
  experienceTitle: 'Опыт работы',
  skillsTitle: 'Навыки',
  projectsTitle: 'Side Projects',
  educationTitle: 'Образование',
  contactTitle: 'Контакты',
  experience: [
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
  ],
  skills: [
    { label: 'Backend', items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'WCF', 'Entity Framework', 'Microservices', 'REST API'] },
    { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Redux', 'jQuery', 'HTML5', 'Bootstrap', 'WPF', 'PRISM'] },
    { label: 'Data & DB', items: ['PostgreSQL', 'MS SQL', 'Elasticsearch', 'CosmosDB', 'Azure'] },
    { label: 'DevOps', items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'GitLab CI/CD', 'Jenkins', 'Ubuntu', 'Linux'] },
    { label: 'ML / CV', items: ['Python', 'OpenCV', 'EmguCV', 'GStreamer', 'Machine Learning', 'Ollama', 'LLM-агенты'] },
  ],
  projects: [
    { title: 'Анализ котировок', desc: 'Проектирование системы анализа котировок на рынках ценных бумаг и валют.' },
    { title: 'ИИ-агенты', desc: 'Работа с ИИ-агентами, развёртывание моделей на ollama и llama.' },
    { title: 'CLR Internals', desc: 'Изучение архитектур операционных систем и спецификации CLI (ECMA-335) для глубокого понимания работы CLR.' },
  ],
  education: {
    school: 'СГТУ им. Ю.А. Гагарина',
    faculty: 'ИнПИТ, информационная безопасность автоматизированных систем',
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

export const thoughtsRu: ThoughtsTranslations = {
  title: 'Мысли',
  hint: 'Двигайте, прокручивайте и кликайте',
};
