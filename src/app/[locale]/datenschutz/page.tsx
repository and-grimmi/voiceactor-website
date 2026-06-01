import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung / Privacy Policy',
  robots: { index: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

const content = {
  de: {
    title: 'Datenschutzerklärung',
    back: 'Zurück zur Startseite',
    updated: 'Stand',
    sections: [
      {
        title: '1. Datenschutz auf einen Blick',
        subsections: [
          {
            subtitle: 'Allgemeine Hinweise',
            body: 'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.',
          },
        ],
      },
      {
        title: '2. Verantwortliche Stelle',
        body: (
          <>
            Vorname Nachname<br />
            Musterstraße 1<br />
            12345 Musterstadt<br />
            E-Mail:{' '}
            <a href="mailto:kontakt@example.de" className="text-accent hover:text-accent/80 transition-colors">
              kontakt@example.de
            </a>
          </>
        ),
      },
      {
        title: '3. Datenerfassung auf dieser Website',
        subsections: [
          {
            subtitle: 'Kontaktformular',
            body: 'Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.',
          },
        ],
      },
      {
        title: '4. Hosting',
        body: (
          <>
            Diese Website wird bei Vercel Inc., 340 Pine Street, Suite 701, San Francisco,
            California 94104, USA gehostet. Weitere Informationen:{' '}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 transition-colors">
              vercel.com/legal/privacy-policy
            </a>
          </>
        ),
      },
      {
        title: '5. Ihre Rechte',
        body: 'Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ggf. ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.',
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    back: 'Back to home',
    updated: 'Last updated',
    sections: [
      {
        title: '1. Privacy at a Glance',
        subsections: [
          {
            subtitle: 'General Information',
            body: 'The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to personally identify you.',
          },
        ],
      },
      {
        title: '2. Data Controller',
        body: (
          <>
            First name Last name<br />
            Sample Street 1<br />
            12345 Sample City<br />
            Email:{' '}
            <a href="mailto:kontakt@example.de" className="text-accent hover:text-accent/80 transition-colors">
              kontakt@example.de
            </a>
          </>
        ),
      },
      {
        title: '3. Data Collection on This Website',
        subsections: [
          {
            subtitle: 'Contact Form',
            body: 'If you send us enquiries via the contact form, your details from the enquiry form, including the contact details you provide there, will be stored by us for the purpose of processing the enquiry and in case of follow-up questions. We do not share this data without your consent. The processing of this data is based on Art. 6 para. 1 lit. b GDPR.',
          },
        ],
      },
      {
        title: '4. Hosting',
        body: (
          <>
            This website is hosted by Vercel Inc., 340 Pine Street, Suite 701, San Francisco,
            California 94104, USA. For more information:{' '}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 transition-colors">
              vercel.com/legal/privacy-policy
            </a>
          </>
        ),
      },
      {
        title: '5. Your Rights',
        body: 'You have the right to receive, free of charge, information about your stored personal data, its origin and recipients, and the purpose of the data processing, as well as the right to have this data corrected or deleted at any time. You can contact us at any time for this and other questions on the subject of personal data.',
      },
    ],
  },
} as const;

type Section = {
  title: string;
  body?: React.ReactNode;
  subsections?: { subtitle: string; body: string }[];
};

export default async function DatenschutzPage({ params }: Props) {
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
            {(c.sections as Section[]).map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-display text-foreground mb-3">{section.title}</h2>
                {section.body && <p>{section.body}</p>}
                {section.subsections?.map((sub) => (
                  <div key={sub.subtitle} className="mt-3">
                    <h3 className="text-base font-semibold text-foreground/90 mb-2">{sub.subtitle}</h3>
                    <p>{sub.body}</p>
                  </div>
                ))}
              </section>
            ))}

            <p className="text-sm text-muted-foreground pt-4 border-t border-border">
              {c.updated}:{' '}
              {new Date().toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
                year: 'numeric',
                month: 'long',
              })}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}