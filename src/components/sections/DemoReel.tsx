'use client';

import { useTranslations, useLocale } from 'next-intl';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';
import type { Demo } from '@/types';

type DemoReelProps = {
  demos: Demo[];
};

export function DemoReel({ demos }: DemoReelProps) {
  const t = useTranslations('demos');
  const locale = useLocale();
  const { ref, isInView } = useInView();

  return (
    <section id="demos" className="section-padding bg-background">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section header */}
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

        {/* Demo grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {demos.map((demo, index) => (
            <div
              key={demo.id}
              className={cn(
                'group transition-all duration-700',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                { 'delay-150': index === 1, 'delay-300': index === 2 }
              )}
            >
              <div className="bg-card border border-border hover:border-accent/40 transition-colors duration-300 p-1 rounded-sm">
                <VideoPlayer
                  src={demo.file}
                  poster={demo.poster}
                  title={locale === 'de' ? demo.titleDe : demo.titleEn}
                  duration={demo.duration}
                  className="rounded-sm"
                />
                <div className="p-4">
                  <h3 className="text-base font-display text-foreground mb-1 group-hover:text-accent transition-colors">
                    {locale === 'de' ? demo.titleDe : demo.titleEn}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {locale === 'de' ? demo.descriptionDe : demo.descriptionEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}