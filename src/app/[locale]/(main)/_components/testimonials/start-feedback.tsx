'use client'
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { ClipboardPenLine } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion'

export default function StartFeedback() {
  // Translation
  const t = useTranslations('testimonials');

  return (
    <motion.section
      initial={{ width: '80%' }}
      whileInView={{ width: '100%' }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto flex h-64 flex-col items-center justify-center space-y-5 bg-gradient-to-r from-brand-action to-interactive-primary shadow-2xl shadow-brand-action/20"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/15 border border-white/20">
        <ClipboardPenLine className="size-6 text-white" />
      </div>
      <div className="text-center space-y-1.5 px-4">
        <h2 className="text-2xl font-bold text-white">{t('page-form-title')}</h2>
        <p className="text-white/75 text-sm max-w-sm mx-auto">
          {t('page-form-subtitle')}
        </p>
      </div>
      <Link href={'/testimonial'} className='hidden'>
        <Button className="px-8 py-5 rounded-full bg-white text-primary font-bold hover:bg-white/90 hover:text-primary shadow-lg shadow-black/10 transition-all hover:scale-105">
          {t('form-button')}
        </Button>
      </Link>
    </motion.section>
  );
}