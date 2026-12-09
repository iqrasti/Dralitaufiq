/**
 * The published articles, newest first, and the small things the pages show about them.
 * An article is shown only when it is ticked "Published" in the editor and its date is not in the future.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export const LANGUAGES = {
  en: { name: 'English', dir: 'ltr' as const },
  ar: { name: 'العربية', dir: 'rtl' as const },
  so: { name: 'Soomaali', dir: 'ltr' as const },
};

export async function publishedArticles(): Promise<Article[]> {
  const now = Date.now();
  return (await getCollection('articles', (a) => a.data.published && a.data.date.getTime() <= now)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const articleHref = (a: Article) => `/articles/${a.id}`;

/** "9 December 2026", in the article's own language where the browser's data has it. */
export function dateLine(d: Date, language: keyof typeof LANGUAGES = 'en'): string {
  const locale = { en: 'en-GB', ar: 'ar', so: 'so' }[language];
  try {
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

/** Minutes to read, at 200 words a minute, counted on the text without its markup. */
export function minutes(body: string | undefined): number {
  const words = (body ?? '').replace(/[#*_>`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** The cover picture and its description, or none: what the editor's "Picture" tick and fields hold. */
export function coverOf(a: Article): { image: string; alt: string } | null {
  const { discriminant, value } = a.data.cover;
  return discriminant && value?.src ? { image: value.src, alt: value.alt } : null;
}
