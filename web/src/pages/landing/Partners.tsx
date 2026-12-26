import type { CSSProperties } from 'react';
import { Bi } from '../../components/Bi.tsx';
import { t, type StringKey, type Text } from '../../i18n/index.ts';
import sarvamUrl from '../../assets/partners/sarvam.svg';

/*
  Sarvam's official wordmark, bundled so nothing loads from external servers during a demo.
  It is drawn as a mask over the current text colour, so it takes the theme's ink.
*/
const LOGOS = {
  sarvam: { name: 'Sarvam AI', src: sarvamUrl, ratio: 202 / 32, href: 'https://www.sarvam.ai' },
} as const;

type LogoKey = keyof typeof LOGOS;

/** One partner wordmark as a link to its site. `className` sets the height and colour. */
export function PartnerLogo({ name, className = '' }: { name: LogoKey; className?: string }) {
  const logo = LOGOS[name];
  const mask = `url("${logo.src}") left center / contain no-repeat`;
  const style: CSSProperties = { aspectRatio: logo.ratio, mask, WebkitMask: mask };
  return (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center rounded-md transition-opacity duration-150 hover:opacity-100 ${className}`}
    >
      <span aria-hidden="true" className="block h-full bg-current" style={style} />
      <span className="sr-only">{logo.name} (opens in a new tab)</span>
    </a>
  );
}

/** Sarvam-only technology credit under How it works. */
// Sarvam translated "Powered by" literally, as giving electrical power, so that label stays in English.
const CREDITS: { label: Text; logo: LogoKey; size: string; note?: StringKey }[] = [
  { label: { en: 'Powered by', ml: '', ta: '', hi: '' }, logo: 'sarvam', size: 'h-12 py-3', note: 'partnerSarvamNote' },
];

export function Partners() {
  return (
    <section aria-labelledby="credits-title" className="mx-auto max-w-[76rem] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
      <Bi k="creditsTitle" as="h2" id="credits-title" className="sr-only" />
      <ul role="list" className="grid border-t border-white/10 pt-8">
        {CREDITS.map(({ label, logo, size, note }) => (
          <li
            key={logo}
            className="flex flex-col items-start py-2 sm:flex-row sm:items-center sm:gap-6"
          >
            <div className="flex flex-col items-start">
              <Bi text={label} className="text-caption font-semibold text-gold" mlClassName="mt-0.5 font-normal" />
              <PartnerLogo name={logo} className={`mt-1 text-ink-inverse opacity-85 ${size}`} />
            </div>
            {note && <Bi k={note} as="p" className="mt-2 max-w-[28rem] text-small text-ink-inverse-muted sm:mt-0" mlClassName="mt-0.5" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
