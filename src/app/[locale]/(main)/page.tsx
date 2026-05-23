import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';
import Booking from './_components/form/Booking';
import HomeFAQ from './_components/testimonials/home-faq';
import HomeServices from './services/home-services';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../public/data/data';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const { domainName } = data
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

export default function Home() {
  return (
    <main className='flex flex-col items-center'>
      <Hero />
      <ScrollReveal>
        <DoctorProfile />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <HomeServices />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <Testimonials />
      </ScrollReveal>

      <section id="faq-booking" className="py-20 md:py-24 w-full bg-background border-t border-border/30 flex justify-center">
        <div className='grid lg:grid-cols-2 grid-cols-1 gap-12 px-4 max-w-7xl w-full items-start'>
          <HomeFAQ />
          <Booking />
        </div>
      </section>

    </main>
  );
}