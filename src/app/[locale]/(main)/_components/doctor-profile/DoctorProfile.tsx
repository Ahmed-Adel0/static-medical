"use client"
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/shared/section-header';
import DoctorAvatar from './_components/doctor-avatar';
import DoctorBio from './_components/doctor-bio';
import DoctorStatsGrid from './_components/doctor-stats';
import DoctorEducation from './_components/doctor-education';
import DoctorCertifications from './_components/doctor-certifications';
import { useTranslations } from 'next-intl';
import { data } from '../../../../../../public/data/data';
import { EducationItem } from '../../../../../../public/data/data.types';

export const scrollToSection = () => {
  const el = document.getElementById("booking");
  el?.scrollIntoView({ behavior: "smooth" });
};

export default function DoctorProfile() {
  const t = useTranslations('doctor');
  const { doctor_profile, doctor_stats } = data.doctor

  // Merge static education (institution + year) with translated degrees from i18n
  const education: EducationItem[] = doctor_profile.education.map((item, index) => ({
    ...item,
    degree: t(`education.${index}.degree`),
  }));

  return (
    <section
      // ← fixed
      className="relative w-full overflow-hidden bg-gradient-to-br from-background via-[--surface-muted]/20 to-background py-20 md:py-24"
    >

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          // ← fixed
          className="absolute top-[-10%] start-[-10%] w-[40%] h-[40%] rounded-full bg-[--brand-action]/8 blur-[100px]"
        />
        <div
          // ← fixed
          className="absolute bottom-[-10%] end-[-10%] w-[40%] h-[40%] rounded-full bg-[--interactive-primary]/15 blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 xl:px-20 relative z-10">
        {/* Section header */}
        <SectionHeader
          badge={t('section-badge')}
          title={t('section-title')}
          subtitle={t('section-subtitle')}
          theme="light"
          className="mb-16"
        />

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* LEFT – Avatar + Stats */}
          <div className="sticky top-3 flex flex-col items-center lg:items-start gap-8">
            <DoctorAvatar
              image={doctor_profile.image}
              name={t('name')}
            />
            <DoctorStatsGrid
              stats={doctor_stats}
              casesLabel={t('stats.cases')}
              surgeriesLabel={t('stats.surgeries')}
              branchesLabel={t('stats.branches')}
            />
          </div>

          {/* RIGHT – Bio + Education + Certifications + CTA */}
          <div className="flex flex-col gap-8">
            <DoctorBio
              name={t('name')}
              specialty={t('specialty')}
              bio={t('bio')}
              licenseNumber={doctor_profile.licenseNumber}
              yearsOfExperience={doctor_profile.yearsOfExperience}
              licenseLabel={t('license')}
              experienceLabel={t('experience')}
            />

            <DoctorEducation
              education={education}
              title={t('education-title')}
            />

            <DoctorCertifications
              certifications={doctor_profile.certifications}
              title={t('certifications-title')}
            />

            {/* CTA Button */}
            <Button
              onClick={scrollToSection}
              // ← fixed
              className="self-start h-auto inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-[--brand-action-text] rounded-full bg-gradient-to-r from-[--brand-action] to-[--interactive-primary] shadow-lg shadow-[--brand-action]/30 hover:opacity-90 transition-all border-none animate-cta-pulse"
            >
              {t('cta')}
              <svg
                className="w-5 h-5 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>

          </div>
        </div>


      </div>
    </section>
  );
}
