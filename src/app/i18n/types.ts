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

export interface AboutExperience {
  company: string;
  period: string;
  role: string;
  points: string[];
}

export interface AboutSkillGroup {
  label: string;
  items: string[];
}

export interface AboutProject {
  title: string;
  desc: string;
}

export interface AboutEducation {
  school: string;
  faculty: string;
  year: string;
}

export interface AboutContact {
  email: string;
  telegram: string;
  telegramUrl: string;
  hh: string;
  github: string;
  phone: string;
}

export interface AboutTranslations {
  name: string;
  title: string;
  role: string;
  summary: string;
  experienceTitle: string;
  skillsTitle: string;
  projectsTitle: string;
  educationTitle: string;
  contactTitle: string;
  experience: AboutExperience[];
  skills: AboutSkillGroup[];
  projects: AboutProject[];
  education: AboutEducation;
  contact: AboutContact;
}

export interface ThoughtsTranslations {
  title: string;
  hint: string;
}
