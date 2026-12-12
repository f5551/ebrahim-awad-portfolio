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
        className="inline-flex min-h-11 items-center underline underline-offset-4"
        href={href}
        hrefLang={target}
        lang={target}
        dir="auto"
      >
        {target === 'ar' ? 'العربية' : 'English'}
      </a>
    </nav>
  );
}
