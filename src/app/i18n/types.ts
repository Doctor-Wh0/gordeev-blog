export type Lang = 'ru' | 'en' | 'it';

export interface HomeTranslations {
  name: string;
  role: string;
  badge: string;
}

export interface NavTranslations {
  home: string;
  projects: string;
  articles: string;
  thoughts: string;
  chat: string;
  about: string;
}

export interface AboutTranslations {
  title: string;
  role: string;
  summary: string;
  experienceTitle: string;
  skillsTitle: string;
  projectsTitle: string;
  educationTitle: string;
  contactTitle: string;
  // experience entries will be in a separate array
}
