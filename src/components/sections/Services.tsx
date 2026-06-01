'use client';

import { useTranslations } from 'next-intl';
import {
  Megaphone,
  BookOpen,
  GraduationCap,
  Clapperboard,
  Zap,
  Drama,
  Globe,
  MessageSquare,
} from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

const GENRE_ICONS = {
  advertising: Megaphone,
  audiobook: BookOpen,
  elearning: GraduationCap,
  dubbing: Clapperboard,
  trailer: Zap,
  character: Drama,
} as const;

const LANGUAGE_ICONS = {
  german: MessageSquare,
  english: Globe,
} as const;

type GenreKey = keyof typeof GENRE_ICONS;
type LanguageKey = keyof typeof LANGUAGE_ICONS;

export function Services() {
  const t = useTranslations('services');
  const { ref, isInView } = useInView();

  const genres = Object.keys(GENRE_ICONS) as GenreKey[];
  const languages = Object.keys(LANGUAGE_ICONS) as LanguageKey[];

  return (
    <section id="services" className="section-padding bg-card">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div
          className={cn(
            'mb-16 transition-all duration-700',
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          )}
        >
          <span className="gold-line" />
          <h2 className="text-4xl lg:text-5xl font-display text-foreground mb-4">
            {t('title')}
          </h2>
          <p className="text-muted-foreground max-w-xl">{t('subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Genres – takes 2 columns */}
          <div
            className={cn(
              'lg:col-span-2 transition-all duration-700 delay-150',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h3 className="text-xs tracking-widest uppercase text-accent mb-8">
              {t('genresTitle')}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {genres.map((key) => {
                const Icon = GENRE_ICONS[key];
                return (
                  <div
                    key={key}
                    className="group flex gap-4 p-5 bg-background border border-border hover:border-accent/30 transition-all duration-300 rounded-sm"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">
                        {t(`genres.${key}.name`)}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t(`genres.${key}.description`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Languages */}
          <div
            className={cn(
              'transition-all duration-700 delay-300',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h3 className="text-xs tracking-widest uppercase text-accent mb-8">
              {t('languagesTitle')}
            </h3>
            <div className="flex flex-col gap-4">
              {languages.map((key) => {
                const Icon = LANGUAGE_ICONS[key];
                return (
                  <div
                    key={key}
                    className="group flex gap-4 p-6 bg-background border border-border hover:border-accent/30 transition-all duration-300 rounded-sm"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-base font-display text-foreground mb-1">
                        {t(`languages.${key}.name`)}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t(`languages.${key}.description`)}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Studio note */}
              <div className="mt-4 p-5 border border-accent/20 bg-accent/5 rounded-sm">
                <p className="text-xs text-accent/80 leading-relaxed">
                  Professionelles Heimstudio · H.264 / WAV / AIFF · Schnelle Lieferzeiten
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}