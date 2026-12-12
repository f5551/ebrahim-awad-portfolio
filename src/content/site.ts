export type Locale = 'en' | 'ar';

interface SiteCopy {
  direction: 'ltr' | 'rtl';
  name: string;
  status: string;
  languageNavigation: string;
}

export const siteCopy = {
  en: {
    direction: 'ltr',
    name: 'Ebrahim Awad Portfolio',
    status: 'Site foundation',
    languageNavigation: 'Language',
  },
  ar: {
    direction: 'rtl',
    name: 'الموقع الشخصي لإبراهيم عوض',
    status: 'النسخة التأسيسية للموقع',
    languageNavigation: 'اللغة',
  },
} satisfies Record<Locale, SiteCopy>;
