import type { ReactNode } from 'react';
import { LanguageSwitch } from './LanguageSwitch.tsx';

/** The Sagar Log mark: a coastal fishing boat in profile. */
export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M3 18.5h26.5c-1.8 4.2-5.6 6-13 6-6.2 0-11.2-1.8-13.5-6z" fill="currentColor" />
      <path d="M9.5 18.5v-6.8h8.5l2.2 6.8z" fill="currentColor" opacity="0.65" />
      <rect x="21" y="9.5" width="1.8" height="9" fill="currentColor" />
      <path d="M22.8 11.2 28 17.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

interface AppShellProps {
  children: ReactNode;
  /** Anything to show at the end of the header bar. */
  headerEnd?: ReactNode;
  /** teak: dark header over the page, for the landing page and crew screens. cream: light page. */
  tone?: 'teak' | 'cream';
  /** Id of the main action, for the skip link. */
  skipTo?: string;
  skipLabel?: string;
  /** Replaces the default one-line footer. */
  footer?: ReactNode;
  /** Show the language switch as a globe only, for a crowded phone header. */
  compactLanguage?: boolean;
}

/** Header, main area and footer shared by every screen. */
export function AppShell({ children, headerEnd, tone = 'teak', skipTo = 'main', skipLabel = 'Skip to content', footer, compactLanguage = false }: AppShellProps) {
  return (
    <div className={`flex min-h-dvh flex-col ${tone === 'cream' ? 'surface-light bg-surface' : 'bg-teak text-ink-inverse'}`}>
      <a
        href={`#${skipTo}`}
        className="fixed left-3 top-3 z-50 -translate-y-20 rounded-control bg-gold px-4 py-2 font-semibold text-teak transition-transform focus-visible:translate-y-0"
      >
        {skipLabel}
      </a>
      <header className="absolute inset-x-0 top-0 z-30 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex shrink-0 items-center gap-2 rounded-md text-ink-inverse">
            <BrandMark className="size-7 text-gold" />
            <span className="font-display text-[1.125rem] font-semibold tracking-[-0.01em]">Sagar Log</span>
          </a>
          <div className="flex min-w-0 items-center gap-2">
            {headerEnd}
            <LanguageSwitch compact={compactLanguage} />
          </div>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer ?? (
        <footer className="bg-teak-deep pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-8 text-small text-ink-inverse-muted">
          <div className="mx-auto flex max-w-[76rem] flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
            <p>Built for the Sarvam Year-End Hackathon, 2026.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
