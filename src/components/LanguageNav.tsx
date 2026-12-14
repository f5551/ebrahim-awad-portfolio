import type { Locale } from '../content/site';

interface Props {
  label: string;
  target: Locale;
  href: string;
}

export function LanguageNav({ label, target, href }: Props) {
  return (
    <nav aria-label={label}>
      <a
        className="inline-flex min-h-11 items-center gap-2"
        href={href}
        hrefLang={target}
        lang={target}
        dir="auto"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>
        {target === 'ar' ? 'العربية' : 'English'}
      </a>
    </nav>
  );
}
