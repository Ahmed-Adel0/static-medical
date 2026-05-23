'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { BeforeAfterSlider } from './before-after-slider';

const MAX_CARDS = 4;

type WorksSectionProps = {
  limit?: number;
  showDescription?: boolean;
};

export default function WorksSection({ limit, showDescription = false }: WorksSectionProps) {
  const t = useTranslations('worksPage');

  const cases = [
    {
      id: '1',
      beforeSrc: '/assets/images/clincal.png',
      afterSrc: '/assets/images/clincal.png',
      beforeFilter: 'grayscale(100%) contrast(125%)',
      afterFilter: 'none',
      title: t('cases.1.title'),
      description: t('cases.1.description'),
    },
    {
      id: '2',
      beforeSrc: '/assets/images/doctor.png',
      afterSrc: '/assets/images/doctor.png',
      beforeFilter: 'grayscale(100%) blur(1.5px)',
      afterFilter: 'none',
      title: t('cases.2.title'),
      description: t('cases.2.description'),
    },
    {
      id: '3',
      beforeSrc: '/assets/images/clincal.png',
      afterSrc: '/assets/images/clincal.png',
      beforeFilter: 'sepia(0.8) contrast(1.1) brightness(0.9)',
      afterFilter: 'none',
      title: t('cases.3.title'),
      description: t('cases.3.description'),
    },
    {
      id: '4',
      beforeSrc: '/assets/images/doctor.png',
      afterSrc: '/assets/images/doctor.png',
      beforeFilter: 'grayscale(100%) contrast(110%) brightness(0.85)',
      afterFilter: 'none',
      title: t('cases.4.title'),
      description: t('cases.4.description'),
    },
  ];

  const cardCount = limit ? Math.min(limit, MAX_CARDS) : MAX_CARDS;
  const displayedCases = cases.slice(0, cardCount);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {displayedCases.map((c) => (
          <div
            key={c.id}
            className={`bg-card/50 backdrop-blur-md border border-border/50 rounded-3xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col ${
              showDescription ? 'p-3 sm:p-4 gap-3' : 'p-4 sm:p-5'
            }`}
          >
            <BeforeAfterSlider
              beforeSrc={c.beforeSrc}
              afterSrc={c.afterSrc}
              beforeFilter={c.beforeFilter}
              afterFilter={c.afterFilter}
              beforeLabel={t('viewBefore')}
              className={
                showDescription
                  ? 'aspect-square min-h-[220px] sm:min-h-[260px] xl:min-h-[280px]'
                  : 'aspect-square min-h-[220px] sm:min-h-[260px]'
              }
            />

            {showDescription ? (
              <div className="flex flex-col gap-1 px-0.5">
                <h3 className="text-sm font-bold text-foreground leading-snug line-clamp-2">
                  {c.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {c.description}
                </p>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
