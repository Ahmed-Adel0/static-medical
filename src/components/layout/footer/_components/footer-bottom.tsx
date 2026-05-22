'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { FooterSocial } from './footer-social';

export function FooterBottom() {
  const t = useTranslations('footer.bottom');
  const year = new Date().getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row"
    >
      {/* Copyright */}
      <p className="text-xs text-muted-foreground">
        {t('copyright', { year })}
      </p>

      {/* Social Icons */}
      <FooterSocial />
    </motion.div>
  );
}