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
  const tAuth = useTranslations('auth');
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
              {/* Auth Buttons Section */}
              <div className="flex flex-col gap-2">
                <Button asChild variant="outline" className="w-full justify-center rounded" onClick={() => setIsOpen(false)}>
                  <Link href="/login">{tAuth('login.title')}</Link>
                </Button>
                <Button
                  onClick={() => setIsOpen(false)}
                  className="w-full sm:w-auto px-6 py-2 text-sm sm:text-base bg-linear-to-tl from-primary to-secondary text-white rounded font-bold shadow-2xl shadow-sidebar-primary/20 transition-colors"
                >
                  <Link href="/register">{tAuth('register.title')}</Link>
                </Button>
              </div>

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
