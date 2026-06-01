'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Quote, Star } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/types';

type TestimonialsProps = {
  testimonials: Testimonial[];
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  const t = useTranslations('testimonials');
  const locale = useLocale();
  const { ref, isInView } = useInView();

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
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
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={cn(
                'bg-card border border-border p-7 rounded-sm transition-all duration-700 hover:border-accent/30',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                index === 1 && 'delay-150',
                index === 2 && 'delay-300'
              )}
            >
              <Quote className="text-accent/40 mb-5" size={28} />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < testimonial.rating ? 'text-accent fill-accent' : 'text-border'
                    }
                  />
                ))}
              </div>

              <blockquote className="text-foreground/80 text-sm leading-relaxed mb-6 italic">
                &ldquo;{locale === 'de' ? testimonial.quoteDe : testimonial.quoteEn}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-5 border-t border-border">
                {testimonial.avatar ? (
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-accent text-sm font-display">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} · {testimonial.company}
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