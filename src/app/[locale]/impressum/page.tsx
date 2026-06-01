import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Impressum / Imprint',
  robots: { index: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

const content = {
  de: {
    title: 'Impressum',
    back: 'Zurück zur Startseite',
    section1Title: 'Angaben gemäß § 5 TMG',
    section1Body: (
      <>
        Vorname Nachname<br />
        Musterstraße 1<br />
        12345 Musterstadt<br />
        Deutschland
      </>
    ),
    section2Title: 'Kontakt',
    section2Body: (
      <>
        Telefon: +49 (0) 123 456789<br />
        E-Mail:{' '}
        <a href="mailto:kontakt@example.de" className="text-accent hover:text-accent/80 transition-colors">
          kontakt@example.de
        </a>
      </>
    ),
    section3Title: 'Umsatzsteuer-ID',
    section3Body: (
      <>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
        DE 000 000 000
      </>
    ),
    section4Title: 'Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV',
    section4Body: (
      <>
        Vorname Nachname<br />
        Musterstraße 1<br />
        12345 Musterstadt
      </>
    ),
    section5Title: 'Haftung für Inhalte',
    section5Body:
      'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.',
    section6Title: 'Haftung für Links',
    section6Body:
      'Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.',
    section7Title: 'Urheberrecht',
    section7Body:
      'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.',
  },
  en: {
    title: 'Imprint',
    back: 'Back to home',
    section1Title: 'Information pursuant to § 5 TMG (German Telemedia Act)',
    section1Body: (
      <>
        First name Last name<br />
        Sample Street 1<br />
        12345 Sample City<br />
        Germany
      </>
    ),
    section2Title: 'Contact',
    section2Body: (
      <>
        Phone: +49 (0) 123 456789<br />
        Email:{' '}
        <a href="mailto:kontakt@example.de" className="text-accent hover:text-accent/80 transition-colors">
          kontakt@example.de
        </a>
      </>
    ),
    section3Title: 'VAT Identification Number',
    section3Body: (
      <>
        VAT identification number pursuant to § 27 a of the German Value Added Tax Act:<br />
        DE 000 000 000
      </>
    ),
    section4Title: 'Person responsible for editorial content (§ 55 para. 2 RStV)',
    section4Body: (
      <>
        First name Last name<br />
        Sample Street 1<br />
        12345 Sample City
      </>
    ),
    section5Title: 'Liability for Content',
    section5Body:
      'As a service provider, we are responsible for our own content on these pages in accordance with general legislation pursuant to § 7 para. 1 TMG. According to §§ 8 to 10 TMG, however, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.',
    section6Title: 'Liability for Links',
    section6Body:
      'Our website contains links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the linked pages is always responsible for the contents of the linked pages.',
    section7Title: 'Copyright',
    section7Body:
      'The content and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution, or any form of commercialisation of such material beyond the scope of the copyright law shall require the prior written consent of its respective author or creator.',
  },
} as const;

export default async function ImpressumPage({ params }: Props) {
  const { locale } = await params;
  const lang = locale === 'en' ? 'en' : 'de';
  const c = content[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-10"
          >
            <ArrowLeft size={16} />
            {c.back}
          </Link>

          <h1 className="text-4xl font-display text-foreground mb-3">{c.title}</h1>
          <span className="gold-line" />

          <div className="space-y-8 text-foreground/80 leading-relaxed">
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section1Title}</h2>
              <p>{c.section1Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section2Title}</h2>
              <p>{c.section2Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section3Title}</h2>
              <p>{c.section3Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section4Title}</h2>
              <p>{c.section4Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section5Title}</h2>
              <p>{c.section5Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section6Title}</h2>
              <p>{c.section6Body}</p>
            </section>
            <section>
              <h2 className="text-xl font-display text-foreground mb-3">{c.section7Title}</h2>
              <p>{c.section7Body}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}