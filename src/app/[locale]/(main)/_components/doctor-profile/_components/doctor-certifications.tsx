'use client';

import Image from 'next/image';
import { useState } from 'react';

interface DoctorCertificationsProps {
  certifications: string[];
  title: string;
}

export default function DoctorCertifications({
  certifications,
  title,
}: DoctorCertificationsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <h3
        // ← fixed
        className="text-sm font-semibold uppercase tracking-widest text-[--brand-action]"
      >
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {certifications.map((src, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            // ← fixed
            className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[--border] hover:border-[--brand-action] transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring/50 shadow-sm bg-[--surface-raised]"
            aria-label={`Certification ${index + 1}`}
          >
            <Image
              src={src}
              alt={`Certification ${index + 1}`}
              fill
              sizes="(max-width: 640px) 80px, 96px"
              className="object-contain p-1"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-[--surface-raised]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={certifications[activeIndex]}
              alt={`Certification ${activeIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-contain"
            />
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 end-3 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
