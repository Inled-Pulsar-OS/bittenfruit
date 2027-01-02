import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';

export type NewsEntry = CollectionEntry<'news'> & { slug: string };

/** Notices for a language, newest first. Notices missing in that language fall back to English. */
export async function getNews(locale: Locale): Promise<NewsEntry[]> {
  const all = await getCollection('news');
  const bySlug = new Map<string, NewsEntry>();
  for (const e of all) {
    const [lang, ...rest] = e.id.split('/');
    const slug = rest.join('/').replace(/\.md$/, '');
    if (lang === DEFAULT_LOCALE) bySlug.set(slug, { ...e, slug });
  }
  for (const e of all) {
    const [lang, ...rest] = e.id.split('/');
    const slug = rest.join('/').replace(/\.md$/, '');
    if (lang === locale) bySlug.set(slug, { ...e, slug });
  }
  return [...bySlug.values()].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
