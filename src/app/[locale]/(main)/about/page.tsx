import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import SectionHeader from '@/components/shared/section-header';
import DoctorPageContent from './_components/doctor-page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../public/data/data';
import { EducationItem } from '../../../../../public/data/data.types';
import PageHeader from '@/components/shared/page-header';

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

  return (
    <main className="min-h-screen bg-background">
      <PageHeader title={t('single-doctor-title')} subtitle={t('single-doctor-subtitle')} />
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
            experience: d('stats.experience'),
          }}
        />
      </ScrollReveal>
    </main>
  );
}
