import { en, type StringKey } from './strings.ts';
import { loadText, type LangDict, type Text } from './language.ts';
import mlFile from './ml.json';
import taFile from './ta.json';
import hiFile from './hi.json';

export type { StringKey, Text };

const dicts = {
  ml: mlFile as LangDict,
  ta: taFile as LangDict,
  hi: hiFile as LangDict,
};

/** The English string and its Malayalam, Tamil and Hindi translations. Stale translations are dropped. */
export function t(key: StringKey): Text {
  return loadText(en[key], key, dicts);
}
