import { useSyncExternalStore } from 'react';

/** en: English only. ml/ta/hi: that language, English where a translation is missing. both: English and Malayalam side by side. */
export type AltLang = 'ml' | 'ta' | 'hi';
export type Lang = 'en' | AltLang | 'both';

export const LANGS: readonly Lang[] = ['en', 'ml', 'ta', 'hi', 'both'];

export const FONT_CLASS: Record<AltLang, string> = {
  ml: 'font-ml',
  ta: 'font-ta',
  hi: 'font-hi',
};

export interface Text {
  en: string;
  /** Empty until translated. Unverified until a native speaker has checked it. */
  ml: string;
  ta: string;
  hi: string;
}

export type LangDict = Record<string, { en: string; ml?: string; ta?: string; hi?: string } | undefined>;

const KEY = 'kayal.lang';
const listeners = new Set<() => void>();

function isLang(v: unknown): v is Lang {
  return v === 'en' || v === 'ml' || v === 'ta' || v === 'hi' || v === 'both';
}

function read(): Lang | null {
  try {
    const v = localStorage.getItem(KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

let stored: Lang | null = typeof window === 'undefined' ? null : read();

function applyHtmlLang(lang: Lang) {
  if (typeof document !== 'undefined') document.documentElement.lang = lang === 'both' ? 'en' : lang;
}
applyHtmlLang(stored ?? 'en');

function emit() {
  for (const fn of listeners) fn();
}

if (typeof window !== 'undefined') {
  // Another tab changed the setting.
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    stored = read();
    applyHtmlLang(stored ?? 'en');
    emit();
  });
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function setLang(lang: Lang) {
  stored = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Private mode: the choice lasts for this visit only.
  }
  applyHtmlLang(lang);
  emit();
}

/** The language setting. English until the visitor picks one. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, () => stored ?? 'en', () => 'en');
}

/** False until the visitor has picked a language on this device. */
export function useLangChosen(): boolean {
  return useSyncExternalStore(subscribe, () => stored !== null, () => true);
}

/** The translated text and its BCP 47 language code for the chosen setting, falling back to English when missing. */
export function pickEntry(text: Text, lang: Lang): { text: string; lang: 'en' | AltLang } {
  if (lang === 'ml' || lang === 'ta' || lang === 'hi') {
    const value = text[lang];
    if (value) return { text: value, lang };
  }
  return { text: text.en, lang: 'en' };
}

/** One string for a spot that holds one language, such as a button label or an aria-label. */
export function pick(text: Text, lang: Lang): string {
  return pickEntry(text, lang).text;
}

/** `pick` bound to the current setting, for components with several single-language spots. */
export function usePick() {
  const lang = useLang();
  return (text: Text) => pick(text, lang);
}

/** Fills `{name}`-style placeholders across every language in a Text object. */
export function fillText(text: Text, values: Record<string, string>): Text {
  const sub = (s: string) => s.replace(/\{(\w+)\}/g, (all, k: string) => values[k] ?? all);
  return {
    en: sub(text.en),
    ml: text.ml ? sub(text.ml) : '',
    ta: text.ta ? sub(text.ta) : '',
    hi: text.hi ? sub(text.hi) : '',
  };
}

function lookupTranslation(dict: LangDict, key: string, field: AltLang, source: string, stripDot: boolean): string {
  const entry = dict[key];
  if (!entry || entry.en !== source) return '';
  const raw = entry[field] ?? '';
  if (!raw) return '';
  if (!stripDot || /[.?!)]$/.test(source)) return raw;
  return raw.replace(/\.$/, '');
}

/** Loads a key from English source and per-language JSON dictionaries, dropping stale translations whose stored `en` mismatches. */
export function loadText(source: string, key: string, dicts: { ml: LangDict; ta: LangDict; hi: LangDict }, stripDot = false): Text {
  return {
    en: source,
    ml: lookupTranslation(dicts.ml, key, 'ml', source, stripDot),
    ta: lookupTranslation(dicts.ta, key, 'ta', source, stripDot),
    hi: lookupTranslation(dicts.hi, key, 'hi', source, stripDot),
  };
}

/** The language code for the speech reply the server sends back. */
export function replyLanguage(lang: Lang): 'en-IN' | 'ml-IN' | 'ta-IN' | 'hi-IN' {
  if (lang === 'ta') return 'ta-IN';
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'ml' || lang === 'both') return 'ml-IN';
  return 'en-IN';
}
