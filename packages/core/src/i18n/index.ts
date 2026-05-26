import { en } from './en';
import { ru } from './ru';
import type { Locale } from '../types';
import { useLocaleStore } from '../store/locale';

export type Dictionary = typeof en;
export type TranslationKey = DotNestedKeys<Dictionary>;

const DICTS: Record<Locale, Dictionary> = { en, ru };

export function t(key: TranslationKey, vars?: Record<string, string | number>): string {
  const locale = useLocaleStore.getState().locale;
  const dict = DICTS[locale] ?? en;
  const raw = lookup(dict as unknown as Record<string, unknown>, key) ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}

/** React-friendly hook (re-renders on locale change). */
export function useT(): (key: TranslationKey, vars?: Record<string, string | number>) => string {
  const locale = useLocaleStore((s) => s.locale);
  return (key, vars) => {
    const dict = DICTS[locale] ?? en;
    const raw = lookup(dict as unknown as Record<string, unknown>, key) ?? key;
    if (!vars) return raw;
    return raw.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
  };
}

function lookup(obj: Record<string, unknown>, path: string): string | null {
  const parts = path.split('.');
  let cur: unknown = obj;
  for (const p of parts) {
    if (typeof cur !== 'object' || cur === null) return null;
    cur = (cur as Record<string, unknown>)[p];
  }
  return typeof cur === 'string' ? cur : null;
}

type DotNestedKeys<T> = T extends string
  ? ''
  : {
      [K in Extract<keyof T, string>]: T[K] extends string
        ? `${K}`
        : `${K}.${DotNestedKeys<T[K]>}`;
    }[Extract<keyof T, string>];
