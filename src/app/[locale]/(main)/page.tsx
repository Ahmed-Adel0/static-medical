import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';
import Booking from './_components/form/Booking';
import DoctorStatsSection from './_components/doctor-profile/DoctorStatsSection';
import HomeFAQ from './_components/testimonials/home-faq';
import HomeServices from './services/home-services';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../public/data/data';
import WorksSection from '@/components/shared/works-section';
import SectionHeader from '@/components/shared/section-header';
import { Link } from '@/i18n/navigation';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { domainName } = data;
  const t = await getTranslations<'common'>({
    locale,
    namespace: 'common',
  });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `https://${domainName}/${locale}`,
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
      description: t('description'),
      images: ['/og-image.jpg'],
    },
  };
}

export default async function Home() {
  const t = await getTranslations('worksPage');
  const tb = await getTranslations('booking');

  return (
    <main className="flex w-full flex-col items-center">
      <Hero />
      <DoctorStatsSection />
      <ScrollReveal>
        <DoctorProfile />
      </ScrollReveal>

      <HomeServices />

      <ScrollReveal delay={0.1}>
        <section className="bg-secondary/5 border-border/30 flex w-full justify-center border-y py-20 md:py-24">
          <div className="container mx-auto w-full max-w-screen-2xl px-4 xl:px-20">
            <SectionHeader
              badge={t('badge')}
              title={t('title')}
              subtitle={t('subtitle')}
              theme="light"
              className="mb-12"
            />
            <WorksSection showDescription />
            <div className="mt-12 text-center">
              <Link
                href="/works"
                className="bg-primary text-primary-foreground shadow-primary/10 hover:bg-primary/95 hover:shadow-primary/20 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold shadow-md transition-all duration-300 hover:-translate-y-px hover:shadow-lg active:translate-y-0"
              >
                {t('viewDetails')}
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <Testimonials />
      </ScrollReveal>

      <section
        id="faq"
        className="bg-background border-border/30 flex w-full justify-center border-t py-20 md:py-24"
      >
        <div className="w-full max-w-5xl items-start px-4">
          <HomeFAQ />
        </div>
      </section>

      <section
        id="booking"
        className="bg-secondary/5 border-border/30 flex w-full justify-center border-t py-20 md:py-24"
      >
        <div className="w-full max-w-3xl items-start px-4">
          <SectionHeader
            title={
              <>
                {tb('titleStart')}
                <span className="text-primary">{tb('titleHighlight')}</span>
              </>
            }
            theme="light"
            className="mb-12"
          />
          <Booking />
        </div>
      </section>
    </main>
  );
}
