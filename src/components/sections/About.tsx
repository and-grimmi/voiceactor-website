'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

export function About() {
  const t = useTranslations('about');
  const { ref, isInView } = useInView();

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];

  return (
    <section id="about" className="section-padding bg-card">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <div
            className={cn(
              'relative transition-all duration-700',
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            )}
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Decorative border offset */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-accent/20" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/10" />
              <div className="relative w-full h-full overflow-hidden bg-muted">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 90vw, 40vw"
                />
                {/* Fallback if no image */}
                <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-accent/10 border border-accent/20 mx-auto mb-4 flex items-center justify-center">
                      <span className="text-3xl font-display text-accent">S</span>
                    </div>
                    <p className="text-xs text-muted-foreground tracking-widest uppercase">Portrait</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text column */}
          <div
            className={cn(
              'transition-all duration-700 delay-200',
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            )}
          >
            <span className="gold-line" />
            <h2 className="text-4xl lg:text-5xl font-display text-foreground mb-8">
              {t('title')}
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed mb-12">
              <p>{t('bio1')}</p>
              <p>{t('bio2')}</p>
              <p>{t('bio3')}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl lg:text-4xl font-display text-accent mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}