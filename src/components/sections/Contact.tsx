'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { CheckCircle, AlertCircle, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useInView } from '@/hooks/useInView';
import { sendContactForm } from '@/actions/contact';
import { cn } from '@/lib/utils';
import type { ContactFormState } from '@/types';

const PROJECT_TYPE_KEYS = [
  'advertising',
  'audiobook',
  'elearning',
  'dubbing',
  'trailer',
  'character',
  'other',
] as const;

export function Contact() {
  const t = useTranslations('contact');
  const { ref, isInView } = useInView();
  const [state, action, pending] = useActionState<ContactFormState, FormData>(
    sendContactForm,
    null
  );

  return (
    <section id="contact" className="section-padding bg-background">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20">
          {/* Left: header + info */}
          <div
            className={cn(
              'lg:col-span-2 transition-all duration-700',
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            )}
          >
            <span className="gold-line" />
            <h2 className="text-4xl lg:text-5xl font-display text-foreground mb-6">
              {t('title')}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">{t('subtitle')}</p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-0.5">E-Mail</p>
                  <a
                    href="mailto:kontakt@example.de"
                    className="text-sm text-foreground hover:text-accent transition-colors"
                  >
                    kontakt@example.de
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-0.5">Standort</p>
                  <p className="text-sm text-foreground">Deutschland</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className={cn(
              'lg:col-span-3 transition-all duration-700 delay-200',
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            )}
          >
            {state?.success ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-card border border-accent/20 rounded-sm">
                <CheckCircle className="text-accent mb-5" size={48} />
                <h3 className="text-2xl font-display text-foreground mb-3">{t('successTitle')}</h3>
                <p className="text-muted-foreground max-w-sm">{t('successMessage')}</p>
              </div>
            ) : (
              <form action={action} className="space-y-6" noValidate>
                {/* Error banner */}
                {state?.error && (
                  <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-sm text-sm text-red-400">
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                    <span>{state.error}</span>
                  </div>
                )}

                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t('name')}</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder={t('namePlaceholder')}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('email')}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t('emailPlaceholder')}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                {/* Company + Project Type row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="company">{t('company')}</Label>
                    <Input
                      id="company"
                      name="company"
                      placeholder={t('companyPlaceholder')}
                      autoComplete="organization"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectType">{t('projectType')}</Label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      defaultValue=""
                      className={cn(
                        'flex h-11 w-full rounded-none border border-input bg-muted px-4 py-2 text-sm text-foreground',
                        'focus-visible:outline-none focus-visible:border-accent',
                        'transition-colors duration-200',
                        '[&>option]:bg-card'
                      )}
                    >
                      <option value="" disabled>
                        {t('projectTypePlaceholder')}
                      </option>
                      {PROJECT_TYPE_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {t(`projectTypes.${key}`)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">{t('message')}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t('messagePlaceholder')}
                    rows={5}
                    required
                    className="min-h-[140px]"
                  />
                </div>

                {/* GDPR Consent */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    className="mt-1 w-4 h-4 rounded-none border-input bg-muted accent-accent flex-shrink-0 cursor-pointer"
                  />
                  <label
                    htmlFor="consent"
                    className="text-xs text-muted-foreground leading-relaxed cursor-pointer hover:text-foreground/80 transition-colors"
                  >
                    {t('gdprConsent')}{' '}
                    <a href="/de/datenschutz" className="text-accent hover:underline">
                      (Datenschutzerklärung)
                    </a>
                  </label>
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
                    {pending ? t('submitting') : t('submit')}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}