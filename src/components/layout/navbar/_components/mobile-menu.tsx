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
    <div className="lg:hidden">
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
            className="fixed inset-0 z-100 flex h-screen flex-col bg-background"
          >
            <div>
              {/* Top bar: language, theme, close */}
              <div className="flex items-center justify-between border-b border-border p-3">
                <div className="flex items-center gap-1">
                  <LanguageSwitcher />
                  <ModeToggle />
                </div>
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
              <ul className="flex flex-col gap-4 px-6 py-6">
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
