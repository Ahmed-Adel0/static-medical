'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { data } from '../../../../../public/data/data';

export function DesktopMenu() {
  // Translations
  const t = useTranslations('nav');
  const { navigation_links } = data
  // Hooks
  const pathname = usePathname();

  return (
    <ul className="hidden lg:flex items-center gap-6">
      {navigation_links.map((link) => {
        const isActive = pathname === link.pathname;

        return (
          <li key={link.pathname} className="relative py-2">
            <Link
              href={link.pathname}
              className={cn(
                'text-[15px] font-medium transition-all duration-200 relative',
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-foreground/70 hover:text-primary'
              )}
            >
              {t(link.labelKey)}
              {isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary rounded-full" />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
