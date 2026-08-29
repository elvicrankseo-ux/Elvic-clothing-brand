'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

const CATEGORY_LINKS = [
  { label: 'Unisex', href: '/category/unisex' },
  { label: 'Accessories', href: '/category/accessories' },
];

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-ink/40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-ivory"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <span className="font-display text-xl tracking-[0.15em] text-ink">ELVIC</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile primary" className="flex-1 px-5 py-6">
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block py-3 font-display text-2xl text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-eyebrow mb-3 text-xs font-medium text-stone">More to Shop</p>
                <ul className="space-y-3">
                  <li>
                    <Link href="/shop" onClick={onClose} className="text-sm text-graphite hover:text-ink">
                      Shop All
                    </Link>
                  </li>
                  {CATEGORY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={onClose} className="text-sm text-graphite hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/lookbook" onClick={onClose} className="text-sm text-graphite hover:text-ink">
                      Lookbook
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" onClick={onClose} className="text-sm text-graphite hover:text-ink">
                      About
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
                <Link href="/account" onClick={onClose} className="text-xs text-eyebrow text-graphite hover:text-ink">
                  Account
                </Link>
                <Link href="/wishlist" onClick={onClose} className="text-xs text-eyebrow text-graphite hover:text-ink">
                  Wishlist
                </Link>
                <Link href="/contact" onClick={onClose} className="text-xs text-eyebrow text-graphite hover:text-ink">
                  Contact
                </Link>
              </div>
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
