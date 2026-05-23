import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import WorksSection from '@/components/shared/works-section';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import Container from '@/components/shared/Container';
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
  const t = await getTranslations<'worksPage'>({
    locale,
    namespace: 'worksPage',
  });
  const { domainName } = data;

  return {
    title: t('title'),
    description: t('subtitle'),
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      url: `https://${domainName}/${locale}/works`,
      siteName: t('title'),
      images: [
        {
          url: '/og-image.jpg',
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

export default async function WorksPage() {
  const t = await getTranslations('worksPage');

  return (
    <main className="min-h-screen bg-background">
      <PageHeader badge={t('badge')} title={t('title')} subtitle={t('subtitle')} />
      <Container className="mx-auto max-w-screen-2xl py-16 relative z-10">
        <ScrollReveal>
          <div className="relative z-10">
            <WorksSection showDescription />
          </div>
        </ScrollReveal>
      </Container>
    </main>
  );
}
