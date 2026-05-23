'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { data } from '../../../../../public/data/data';

export function FooterContact() {
  const t = useTranslations('footer.contact');
  const { contactItems } = data.footer

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
        {t('title')}
      </h3>
      <ul className="space-y-2">
        {contactItems.map(({ icon: Icon, label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex items-start gap-2 text-xs text-muted-foreground transition-colors hover:text-sidebar-primary"
            >
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sidebar-primary" />
              <span>{t(label)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}