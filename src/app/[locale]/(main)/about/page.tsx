import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import SectionHeader from '@/components/shared/section-header';
import DoctorPageContent from './_components/doctor-page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../public/data/data';
import { EducationItem } from '../../../../../public/data/data.types';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'about'>({
    locale,
    namespace: 'about',
  });
  const { domainName } = data

  return {
    title: t('page-title'),
    description: t('page-subtitle'),
    openGraph: {
      title: t('page-title'),
      description: t('page-subtitle'),
      url: `https://${domainName}/${locale}/about`,
      siteName: t('page-title'),
      images: [
        {
          url: '/about-og.jpg',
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
      images: ['/about-og.jpg'],
    },
  };
}

export default async function AboutCenterPage() {
  const t = await getTranslations('about');
  const d = await getTranslations('doctor');
  const { doctor_profile, members } = data.doctor

  const doctors = members
  // Merge static education entries with translated degree names for the full profile view
  const education: EducationItem[] = doctor_profile.education.map((item, index) => ({
    ...item,
    degree: d(`education.${index}.degree`),
  }));

  if (doctors.length === 1) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background/90 to-background/80 pt-24 pb-16">
        <div className="container mx-auto px-4 xl:px-20 text-start lg:text-center mb-8 lg:mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">{t('single-doctor-title')}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t('single-doctor-subtitle')}</p>
        </div>
        <ScrollReveal>
          <DoctorPageContent
            name={d('name')}
            specialty={d('specialty')}
            bio={d('bio')}
            licenseLabel={d('license')}
            experienceLabel={d('experience')}
            education={education}
            educationTitle={d('education-title')}
            certificationsTitle={d('certifications-title')}
            statsLabels={{
              cases: d('stats.cases'),
              surgeries: d('stats.surgeries'),
              branches: d('stats.branches'),
            }}
          />
        </ScrollReveal>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background/90 to-background/80">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-16 sm:py-20 border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] start-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 xl:px-20 relative z-10">
          <ScrollReveal>
            <SectionHeader
              title={t('page-title')}
              subtitle={t('page-subtitle')}
              theme="dark"
              as="h1"
            />
          </ScrollReveal>
        </div>
      </div>

      {/* Center Intro & Vision */}
      <section className="py-16 lg:py-24 relative z-10">
        <div className="container mx-auto px-4 xl:px-20 text-start lg:text-center max-w-4xl space-y-6">
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              {t('intro-title')}
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              {t('intro-text')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* If there are MULTIPLE doctors, render the Grid! */}
      <section className="py-16 lg:py-24 bg-primary/5 relative z-10 border-t border-border">
        <div className="container mx-auto px-4 xl:px-20 space-y-12 lg:space-y-16">
          <ScrollReveal delay={0.2}>
            <SectionHeader
              title={t('team-title')}
              subtitle={t('team-subtitle')}
              theme="dark"
            />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
