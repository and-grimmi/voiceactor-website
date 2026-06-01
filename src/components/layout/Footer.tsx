import { useTranslations } from 'next-intl';
import Link from 'next/link';

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="text-sm font-display tracking-[0.2em] uppercase text-foreground mb-1">
              Stimme<span className="text-accent">.</span>
            </p>
            <p className="text-xs text-muted-foreground italic">{t('tagline')}</p>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            <Link
              href="/impressum"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors"
            >
              {t('imprint')}
            </Link>
            <span className="text-border">·</span>
            <Link
              href="/datenschutz"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors"
            >
              {t('privacy')}
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground">
            © {year} Stimme. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}