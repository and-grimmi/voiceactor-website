'use client';

import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoPlayer } from '@/components/ui/VideoPlayer';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Background grain / texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Accent glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div className="animate-slide-up">
            <span className="gold-line" />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display leading-[1.05] tracking-tight text-foreground mb-8 whitespace-pre-line">
              {t('tagline')}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
              {t('subtitle')}
            </p>
            <Button asChild size="lg">
              <a href="#contact">{t('cta')}</a>
            </Button>
          </div>

          {/* Video side */}
          <div className="animate-slide-in-right">
            <div className="relative">
              {/* Decorative border */}
              <div className="absolute -inset-px border border-accent/20 rounded-sm pointer-events-none z-10" />
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-accent/10 rounded-sm pointer-events-none" />
              <VideoPlayer
                src="/videos/intro.mp4"
                poster="/images/hero-poster.jpg"
                title="Intro Video"
                className="rounded-sm shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors animate-fade-in"
        aria-label={t('scrollDown')}
      >
        <span className="text-xs tracking-widest uppercase">{t('scrollDown')}</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}