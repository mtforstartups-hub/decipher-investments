'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { buttonVariants } from './ui/Button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'For Investors', path: '/investors' },
  { name: 'For Startups', path: '/startups' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileMenuOpen = openForPathname === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-border py-4 shadow-sm'
          : 'bg-transparent py-6 border-b border-transparent'
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl md:text-3xl font-display font-bold tracking-tight text-navy"
        >
          <Image
            src="/assets/logo-one.svg"
            alt="Decipher Investments"
            width={180}
            height={56}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8 text-sm font-semibold tracking-wide">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  'transition-colors hover:text-navy',
                  pathname === link.path ? 'text-navy' : 'text-muted'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center">
            <Link href="/contact" className={buttonVariants({ variant: 'navy', size: 'sm' })}>
              Join Decipher
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 -mr-2 text-navy"
          onClick={() => setOpenForPathname(mobileMenuOpen ? null : pathname)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 bg-white border-t border-border overflow-hidden lg:hidden flex flex-col"
          >
            <div className="flex flex-col p-6 gap-8 h-full">
              <nav className="flex flex-col gap-6 mt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={cn(
                      'text-3xl font-display font-medium transition-colors hover:text-navy',
                      pathname === link.path ? 'text-navy' : 'text-muted'
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-4">
                <Link
                  href="/contact"
                  className={buttonVariants({ variant: 'primary', size: 'lg', className: 'w-full' })}
                >
                  Join as Investor
                </Link>
                <Link
                  href="/contact"
                  className={buttonVariants({ variant: 'outline', size: 'lg', className: 'w-full' })}
                >
                  Join as Founder
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
