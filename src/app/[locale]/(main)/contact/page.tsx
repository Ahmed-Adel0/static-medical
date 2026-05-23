import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import ContactContent from './_components/contact-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import PageHeader from '@/components/shared/page-header';
import { data } from '../../../../../public/data/data';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'contactPage'>({
    locale,
    namespace: 'contactPage',
  });
  const { domainName } = data;

  return {
    title: t('title'),
    description: t('subtitle'),
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      url: `https://${domainName}/${locale}/contact`,
      siteName: t('title'),
      images: [
        {
          url: '/og-image.jpg', // Placeholder for actual OG image
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('subtitle'),
      images: ['/og-image.jpg'],
    },
  };
}

export default async function ContactPage() {
  const t = await getTranslations('contactPage');
  return (
    <main className="min-h-screen bg-background pb-16">
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <ScrollReveal>
        <div className="pt-16">
          <ContactContent />
        </div>
      </ScrollReveal>
    </main>
  );
}
