'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { cn } from '@/lib/utils';

const NAV_ITEMS = ['about', 'demos', 'services', 'testimonials', 'contact'] as const;

export function Header() {
  const t = useTranslations('nav');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change / resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/96 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-base font-display tracking-[0.25em] text-foreground hover:text-accent transition-colors uppercase"
          >
            Stimme<span className="text-accent">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`/#${item}`}
                className="text-xs tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors duration-200"
              >
                {t(item)}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-5">
            <LanguageToggle />
            <button
              className="lg:hidden p-1 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-screen' : 'max-h-0'
        )}
      >
        <div className="bg-background/98 backdrop-blur-md border-t border-border px-4 sm:px-6 py-6 flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`/#${item}`}
              className="text-sm tracking-widest uppercase text-foreground/70 hover:text-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t(item)}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}