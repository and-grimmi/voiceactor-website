import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['de', 'en'],
  defaultLocale: 'de',
  localePrefix: 'never',   // no /de or /en in URL
  localeDetection: true,   // auto-detect from Accept-Language header
});