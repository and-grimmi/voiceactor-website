import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { DemoReel } from '@/components/sections/DemoReel';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import testimonials from '@/data/testimonials.json';
import demos from '@/data/demos.json';
import type { Demo, Testimonial } from '@/types';

export default function HomePage() {
  const hasTestimonials = (testimonials as Testimonial[]).length > 0;

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <DemoReel demos={demos as Demo[]} />
        <Services />
        {hasTestimonials && (
          <Testimonials testimonials={testimonials as Testimonial[]} />
        )}
        <Contact />
      </main>
      <Footer />
    </>
  );
}