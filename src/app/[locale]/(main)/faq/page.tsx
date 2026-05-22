import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import React from 'react';
import FAQHero from './_components/faq-hero';
import FaqList from './_components/faq-list';
import FAQContact from './_components/faq-contact';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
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
  const t = await getTranslations<'faq'>({
    locale,
    namespace: 'faq',
  });
  const { domainName } = data

  return {
    title: t('title'),
    description: t('subtitle'),
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      url: `https://${domainName}/${locale}/faq`,
      siteName: t('title'),
      images: [
        {
          url: '/faq-og.jpg',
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
      images: ['/faq-og.jpg'],
    },
  };
}

export default function page() {
  return (
    <main>
      <FAQHero />
      <ScrollReveal>
        <FaqList />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <FAQContact />
      </ScrollReveal>
    </main>
  );
}
