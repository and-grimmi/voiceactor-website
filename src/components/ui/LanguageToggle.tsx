'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const targetLocale = locale === 'de' ? 'en' : 'de';

  const handleSwitch = () => {
    // Sets NEXT_LOCALE cookie and re-renders with new locale – URL stays the same
    router.replace(pathname, { locale: targetLocale });
  };

  return (
    <button
      onClick={handleSwitch}
      className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase transition-colors duration-200 group cursor-pointer"
      aria-label={`Switch to ${targetLocale === 'de' ? 'Deutsch' : 'English'}`}
    >
      <span className={locale === 'de' ? 'text-accent' : 'text-muted-foreground group-hover:text-foreground transition-colors'}>
        DE
      </span>
      <span className="text-border mx-0.5">/</span>
      <span className={locale === 'en' ? 'text-accent' : 'text-muted-foreground group-hover:text-foreground transition-colors'}>
        EN
      </span>
    </button>
  );
}