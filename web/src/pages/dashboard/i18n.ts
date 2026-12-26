import { loadText, type LangDict, type Text } from '../../i18n/language.ts';
import { en, type DashKey } from './strings.ts';
import mlFile from './ml.json';
import taFile from './ta.json';
import hiFile from './hi.json';

const dicts = {
  ml: mlFile as LangDict,
  ta: taFile as LangDict,
  hi: hiFile as LangDict,
};

/** English and its Malayalam, Tamil and Hindi translations. Stale translations are dropped. */
export function d(key: DashKey): Text {
  return loadText(en[key], key, dicts);
}
