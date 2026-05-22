import { getTranslations } from 'next-intl/server';
import SectionHeader from '@/components/shared/section-header';
import FaqList from '../../faq/_components/faq-list';
import Section from '@/components/shared/section';

export default async function HomeFAQ() {
  const t = await getTranslations('faq.hero');

  return (
    <Section className="bg-background">

      <div className="container mx-auto px-4">
        <SectionHeader
          badge={t('badge')}
          title={t('title')}
          subtitle={t('subtitle')}
          theme="light"
          className="mb-12"
        />

        {/* We use the same FaqList component from the FAQ page */}
        <div className="max-w-4xl mx-auto">
          <FaqList />
        </div>
      </div>
    </Section>
  );
}
