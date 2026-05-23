'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { mobileMenuVariants } from '@/lib/animations/navbar-animation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';
import { ModeToggle } from '@/components/shared/mode-toggle';
import { data } from '../../../../../public/data/data';

export function MobileMenu() {
  // Translations
  const t = useTranslations('nav');
  const { navigation_links } = data
  // Hooks
  const pathname = usePathname();

  // State
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Trigger Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="p-2 text-foreground"
        aria-label="Open menu"
        variant="ghost"
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-100 flex flex-col justify-between bg-background h-screen"
          >
            <div>
              {/* Close Button */}
              <div className="flex justify-end p-3">
                <Button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-foreground"
                  aria-label="Close menu"
                  variant="ghost"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              {/* Links List */}
              <ul className="flex flex-col gap-4 px-6">
                {navigation_links.map((link) => {
                  const isActive = pathname === link.pathname;

                  return (
                    <li key={link.pathname}>
                      <Link
                        href={link.pathname}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'text-xl font-semibold transition-colors hover:text-primary',
                          isActive ? 'text-primary' : 'text-muted-foreground'
                        )}
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className='w-full px-6 flex flex-col gap-4 pb-6'>

              {/* Language Switcher & Theme Toggle Section */}
              <div className='w-full border-t border-border pt-4 flex items-center justify-between'>
                <LanguageSwitcher />
                <ModeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
