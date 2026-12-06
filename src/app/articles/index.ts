import { Article, localized } from './types';
import { llamaCppRpc } from './llama-cpp-rpc';

export { localized };
export const articles: Article[] = [
  llamaCppRpc,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}
