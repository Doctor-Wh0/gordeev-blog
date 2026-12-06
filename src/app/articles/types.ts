export interface LocalizedText {
  ru: string;
  en: string;
  it?: string;
}

export interface Article {
  slug: string;
  date: string;
  tags: string[];
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
}

export function localized(text: LocalizedText, lang: string): string {
  if (lang === 'en') return text.en;
  if (lang === 'it' && text.it) return text.it;
  return text.ru;
}
