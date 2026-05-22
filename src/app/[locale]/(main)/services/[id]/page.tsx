import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../../public/data/data';

type Props = {
  params: Promise<{
    id: string;
    locale: string;
  }>;
};

const { services, domainName } = data

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const serviceExists = services.some((s) => s.id === id);
  if (!serviceExists) return {};

  const t = await getTranslations<'services.items'>({ locale, namespace: 'services.items' });
  const title = t(`${id}.title` as any);
  const description = t(`${id}.description` as any);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://${domainName}/${locale}/services/${id}`,
      siteName: title,
      images: [
        {
          url: `/services/${id}-og.jpg`, // Placeholder for actual service image
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: locale,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/services/${id}-og.jpg`],
    },
  };
};

export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const t = await getTranslations('services');
  const tItems = await getTranslations('services.items');
  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-muted/50 pt-24 pb-16">
      <div className="container mx-auto px-4 xl:px-20">
        <ScrollReveal>
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-border shadow-sm flex flex-col md:flex-row gap-10 items-start">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-3xl bg-gradient-to-br from-muted to-muted/50 border border-border flex items-center justify-center text-foreground shadow-sm flex-shrink-0">
              <Icon size={40} />
            </div>
            <div className="flex-1 space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                {tItems(`${id}.title` as any)}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {tItems(`${id}.description` as any)}
              </p>

              <div className="border-t border-border pt-8 mt-8">
                <h3 className="text-xl font-bold text-foreground mb-6">{t('page-title')}</h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-muted0 me-3 flex-shrink-0" />
                    {t('feature-1')}
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-muted0 me-3 flex-shrink-0" />
                    {t('feature-2')}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
};
