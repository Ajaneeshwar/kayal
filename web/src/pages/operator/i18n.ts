import { en, type OperatorKey } from './strings.ts';
import { fillText, loadText, type LangDict, type Text } from '../../i18n/language.ts';
import mlFile from './ml.json';
import taFile from './ta.json';
import hiFile from './hi.json';

export type Pair = Text;

const dicts = {
  ml: mlFile as LangDict,
  ta: taFile as LangDict,
  hi: hiFile as LangDict,
};

/**
 * The English string and its translations. A stale translation is dropped. The translator adds a full
 * stop to some short labels, so one is removed where the English has none.
 */
export function t(key: OperatorKey): Pair {
  return loadText(en[key], key, dicts, true);
}

/** Fills `{name}`-style placeholders across every language. */
export const fill = fillText;
