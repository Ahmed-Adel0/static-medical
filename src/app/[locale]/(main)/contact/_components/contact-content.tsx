'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/shared/section-header';
import Booking from '../../_components/form/Booking';

export default function ContactContent() {
  const t = useTranslations('contactPage');
  const tCommon = useTranslations('common');

  const branches = [
    {
      key: 'branch1',
      name: t('branch1.name'),
      address: t('branch1.address'),
      phone: t('branch1.phone'),
      email: 'riyadh@otein-medical.com',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.484835691157!2d46.6713783!3d24.7135517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d48939b%3A0xf2ef6a8b19688266!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s',
    },
    {
      key: 'branch2',
      name: t('branch2.name'),
      address: t('branch2.address'),
      phone: t('branch2.phone'),
      email: 'jeddah@otein-medical.com',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.234567890123!2d39.183456!3d21.543210!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d0123456789%3A0x1234567890abcdef!2sJeddah%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s',
    },
    {
      key: 'branch3',
      name: t('branch3.name'),
      address: t('branch3.address'),
      phone: t('branch3.phone'),
      email: 'dammam@otein-medical.com',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.901234567890!2d50.123456!3d26.432109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e0123456789%3A0x1234567890abcdef!2sDammam%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s',
    },
  ];

  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <div className="relative z-10 container mx-auto px-4 py-12 md:py-16 xl:px-20">
      {/* Decorative Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:16px_28px]" />

      {/* Page header is already rendered by parent PageHeader; avoid duplicate title */}

      <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Branch Addresses & Map (7 cols) */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {/* Branch List */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {branches.map((branch) => {
              const isActive = activeBranch.key === branch.key;
              return (
                <button
                  key={branch.key}
                  onClick={() => setActiveBranch(branch)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-300 ${
                    isActive
                      ? 'border-primary bg-primary/5 shadow-primary/5 shadow-md'
                      : 'border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card'
                  }`}
                >
                  <div>
                    <h3
                      className={`mb-2 text-sm font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}
                    >
                      {branch.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2 text-xs leading-relaxed">
                      {branch.address}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-bold tracking-wider uppercase ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                  >
                    {isActive ? 'Active Location' : 'View on Map'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Branch Details Cards */}
          <div className="bg-card/60 border-border/50 grid grid-cols-1 gap-4 rounded-3xl border p-6 backdrop-blur-md sm:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Address
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {activeBranch.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Phone
                </h4>
                <a
                  href={`tel:${activeBranch.phone}`}
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                >
                  {activeBranch.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Email
                </h4>
                <a
                  href={`mailto:${activeBranch.email}`}
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                >
                  {activeBranch.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Working Hours
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Sat – Thu: 8 AM – 9 PM
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps Widget */}
          <div className="border-border/50 bg-muted relative h-[320px] w-full overflow-hidden rounded-3xl border shadow-lg">
            <iframe
              src={activeBranch.mapUrl}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen={false}
              loading="lazy"
              title={activeBranch.name}
            />
          </div>
        </div>

        {/* Right Column: Contact Form (5 cols) */}
        <div className="lg:col-span-5">
          <Booking />
        </div>
      </div>
    </div>
  );
}
