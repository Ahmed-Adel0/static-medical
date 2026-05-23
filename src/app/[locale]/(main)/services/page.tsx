import PageHeader from '@/components/shared/page-header';
import ServicesGrid from './_components/services-grid';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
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
  const t = await getTranslations<'services'>({
    locale,
    namespace: 'services',
  });
  const { domainName } = data

  return {
    title: t('page-title'),
    description: t('page-subtitle'),
    openGraph: {
      title: t('page-title'),
      description: t('page-subtitle'),
      url: `https://${domainName}/${locale}/services`,
      siteName: t('page-title'),
      images: [
        {
          url: '/services-og.jpg',
          width: 1200,
          height: 630,
          alt: t('page-title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('page-title'),
      description: t('page-subtitle'),
      images: ['/services-og.jpg'],
    },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');

  return (
    <main>
      <PageHeader title={t('page-title')} subtitle={t('page-subtitle')} />
      <ScrollReveal>
        <ServicesGrid />
      </ScrollReveal>
    </main>
  );
}
