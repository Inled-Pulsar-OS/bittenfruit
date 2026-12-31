import { DEFAULT_LOCALE, type Locale } from './config';
import { en, type Content } from './en';
import { es } from './es';
import { it } from './it';
import { fr } from './fr';
import { de } from './de';
import { ja } from './ja';

export const CONTENT: Record<Locale, Content> = { en, es, it, fr, de, ja };

export function getContent(locale: Locale = DEFAULT_LOCALE): Content {
  return CONTENT[locale] ?? en;
}

/** Replace `{key}` placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match
  );
}

export type { Content };
